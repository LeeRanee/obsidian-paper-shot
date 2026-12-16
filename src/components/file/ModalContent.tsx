import { type App, type FrontMatterCache, Notice, Platform } from 'obsidian';
import React, {
  useState, useRef, type FC, useEffect, useCallback, useMemo,
} from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { isCopiable } from 'src/imageFormatTester';
import { copy, save, saveAll } from '../../utils/capture';
import { getCanvasHeight } from 'src/templates';
import L from '../../L';
import Target, { type TargetRef } from '../common/Target';
import FormItems from '../common/form/FormItems';
import { isEmptyPropertyValue, parsePropertyFields } from '../common/PropertyCard';

const basicSchema: FormSchema<ISettings> = [
  {
    label: L.includingFilename(),
    path: 'showFilename',
    type: 'boolean',
  },
  {
    label: L.imageWidth(),
    path: 'width',
    type: 'number',
  },
  {
    label: L.setting.imageTemplate.label(),
    desc: L.setting.imageTemplate.description(),
    path: 'imageTemplate',
    type: 'template',
  },
  {
    path: 'padding.top',
    label: L.setting.padding.top(),
    desc: L.setting.padding.description(),
    type: 'number',
  },
  {
    path: 'padding.right',
    label: L.setting.padding.right(),
    type: 'number',
  },
  {
    path: 'padding.bottom',
    label: L.setting.padding.bottom(),
    type: 'number',
  },
  {
    path: 'padding.left',
    label: L.setting.padding.left(),
    type: 'number',
  },
];

const propertySchema: FormSchema<ISettings> = [
  {
    label: L.setting.metadataCard.label(),
    desc: L.setting.metadataCard.description(),
    path: 'metadataCard.enable',
    type: 'boolean',
  },
  {
    label: L.setting.metadataCard.fields.label(),
    desc: L.setting.metadataCard.fields.description(),
    path: 'metadataCard.fields',
    type: 'string',
    when: { flag: true, path: 'metadataCard.enable' },
  },
  {
    label: L.setting.metadataCard.position.label(),
    path: 'metadataCard.position',
    type: 'select',
    options: [
      { text: L.setting.metadataCard.position.top(), value: 'top' },
      { text: L.setting.metadataCard.position.bottom(), value: 'bottom' },
    ],
    when: { flag: true, path: 'metadataCard.enable' },
  },
  {
    label: L.setting.metadataCard.style.label(),
    path: 'metadataCard.style',
    type: 'select',
    options: [
      { text: L.setting.metadataCard.style.card(), value: 'card' },
      { text: L.setting.metadataCard.style.inline(), value: 'inline' },
    ],
    when: { flag: true, path: 'metadataCard.enable' },
  },
];

const outputSchema: FormSchema<ISettings> = [
  {
    path: 'resolutionMode',
    label: L.setting.resolutionMode.label(),
    desc: L.setting.resolutionMode.description(),
    type: 'select',
    options: [
      { text: '1x', value: '1x' },
      { text: '2x', value: '2x' },
      { text: '3x', value: '3x' },
      { text: '4x', value: '4x' },
    ],
  },
  {
    path: 'split.mode',
    label: L.setting.split.mode.label(),
    desc: L.setting.split.mode.description(),
    type: 'select',
    options: [
      { text: L.setting.split.mode.none(), value: 'none' },
      { text: L.setting.split.mode.fixed(), value: 'fixed' },
      { text: L.setting.split.mode.hr(), value: 'hr' },
      { text: L.setting.split.mode.auto(), value: 'auto' },
    ],
  },
  {
    path: 'split.height',
    desc: L.setting.split.height.description(),
    label: L.setting.split.height.label(),
    type: 'number',
    when: (settings) => settings.split.mode !== 'none' && settings.split.mode !== 'hr',
  },
  {
    path: 'split.overlap',
    desc: L.setting.split.overlap.description(),
    label: L.setting.split.overlap.label(),
    type: 'number',
    when: (settings) => settings.split.mode === 'fixed',
  },
];

const authorSchema: FormSchema<ISettings> = [
  {
    label: L.setting.userInfo.show(),
    path: 'authorInfo.show',
    type: 'boolean',
  },
  {
    label: L.setting.userInfo.name(),
    path: 'authorInfo.name',
    type: 'string',
    when: { flag: true, path: 'authorInfo.show' },
  },
  {
    label: L.setting.userInfo.remark(),
    path: 'authorInfo.remark',
    type: 'string',
    when: { flag: true, path: 'authorInfo.show' },
  },
  {
    label: L.setting.userInfo.avatar.title(),
    desc: L.setting.userInfo.avatar.description(),
    path: 'authorInfo.avatar',
    type: 'file',
    when: { flag: true, path: 'authorInfo.show' },
  },
  {
    label: L.setting.userInfo.align(),
    path: 'authorInfo.align',
    type: 'select',
    options: [
      { text: 'Left', value: 'left' },
      { text: 'Center', value: 'center' },
      { text: 'Right', value: 'right' },
    ],
    when: { flag: true, path: 'authorInfo.show' },
  },
  {
    label: L.setting.userInfo.position(),
    path: 'authorInfo.position',
    type: 'select',
    options: [
      { text: 'Top', value: 'top' },
      { text: 'Bottom', value: 'bottom' },
    ],
    when: { flag: true, path: 'authorInfo.show' },
  },
];

const watermarkSchema: FormSchema<ISettings> = [
  {
    label: L.setting.watermark.enable.label(),
    path: 'watermark.enable',
    type: 'boolean',
  },
  {
    label: L.setting.watermark.type.label(),
    path: 'watermark.type',
    type: 'select',
    options: [
      { text: L.setting.watermark.type.text(), value: 'text' },
      { text: L.setting.watermark.type.image(), value: 'image' },
    ],
    when: { flag: true, path: 'watermark.enable' },
  },
  {
    label: L.setting.watermark.text.content(),
    path: 'watermark.text.content',
    type: 'string',
    when: settings =>
      settings.watermark.enable && settings.watermark.type === 'text',
  },
  {
    label: L.setting.watermark.image.src.label(),
    path: 'watermark.image.src',
    type: 'file',
    when: settings =>
      settings.watermark.enable && settings.watermark.type === 'image',
  },
  {
    label: L.setting.watermark.opacity(),
    path: 'watermark.opacity',
    type: 'number',
    when: { flag: true, path: 'watermark.enable' },
  },
  {
    label: L.setting.watermark.rotate(),
    path: 'watermark.rotate',
    type: 'number',
    when: { flag: true, path: 'watermark.enable' },
  },
  {
    label: L.setting.watermark.width(),
    path: 'watermark.width',
    type: 'number',
    when: { flag: true, path: 'watermark.enable' },
  },
  {
    label: L.setting.watermark.height(),
    path: 'watermark.height',
    type: 'number',
    when: { flag: true, path: 'watermark.enable' },
  },
];

const ModalContent: FC<{
  markdownEl: Node;
  settings: ISettings;
  frontmatter: FrontMatterCache | undefined;
  title: string;
  app: App;
  metadataMap: Record<string, { type: MetadataType }>;
}> = ({ markdownEl, settings, app, frontmatter, title, metadataMap }) => {
  const [formData, setFormData] = useState<ISettings>(settings);
  const [isGrabbing, setIsGrabbing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const previewOutRef = useRef<HTMLDivElement>(null);
  const mainHeight = Math.min(620, Math.max(280, Math.floor(window.innerHeight * 0.84) - 170));
  const root = useRef<TargetRef>(null);

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  useEffect(() => {
    // 当markdownEl准备好时，更新loading状态
    if (markdownEl && markdownEl instanceof HTMLElement && markdownEl.innerHTML && markdownEl.innerHTML.length > 0) {
      // 给一个小延迟确保内容完全加载
      setTimeout(() => {
        setIsLoading(false);
      }, 100);
    }
    
    // 监听内容加载完成事件
    const handleContentLoaded = () => {
      setIsLoading(false);
    };
    
    window.document.addEventListener("paper-shot-content-loaded", handleContentLoaded);
    
    return () => {
      window.document.removeEventListener("paper-shot-content-loaded", handleContentLoaded);
    };
  }, [markdownEl]);

  const [processing, setProcessing] = useState(false);
  const [allowCopy, setAllowCopy] = useState(true);
  const [rootHeight, setRootHeight] = useState(0);
  const [pages, setPages] = useState(1);
  const [scale, setScale] = useState(1);

  // 添加日志检查函数
  useEffect(() => {
    console.log("ModalContent rendered, loading state:", isLoading);
    console.log("markdownEl content:", markdownEl instanceof HTMLElement ? markdownEl.innerHTML.substring(0, 100) + "..." : "Not HTML Element");
  }, [isLoading, markdownEl]);

  const calculateScale = useCallback(() => {
    if (!root.current?.element || !previewOutRef.current) return 1;
    const contentHeight = root.current.element.clientHeight;
    const contentWidth = root.current.element.clientWidth;
    const previewWidth = previewOutRef.current.clientWidth;

    return Math.min(
      1,
      mainHeight / (contentHeight || 100),
      previewWidth / ((contentWidth || 0) + 2),
    ) / 2;
  }, [mainHeight]);

  useEffect(() => {
    if (!root.current?.element || processing) {
      return;
    }

    const observer = new ResizeObserver(() => {
      if (root.current?.element) {
        if (!processing) {
          setRootHeight(root.current.element.clientHeight);
        }
      }
    });
    observer.observe(root.current.element);
    return () => {
      observer.disconnect();
    };
  }, [root.current?.element, processing]);

  const handleSplitChange = useCallback((positions: number[]) => {
    setPages(positions.length + 1);
  }, []);

  useEffect(() => {
    if (formData.split.mode === 'none') {
      setPages(1);
    }
  }, [formData.split.mode]);

  useEffect(() => {
    // 比例模式：按画布高度计算分页数，覆盖旧 split 分页
    if (formData.imageTemplate.ratio === 'free') {
      return;
    }

    const canvasHeight = getCanvasHeight(formData.width, formData.imageTemplate.ratio);
    if (!canvasHeight || canvasHeight <= 0 || rootHeight <= 0) {
      setPages(1);
      return;
    }

    setPages(Math.max(1, Math.ceil(rootHeight / canvasHeight)));
  }, [formData.imageTemplate.ratio, formData.width, rootHeight]);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    isCopiable(formData.format).then(result => {
      setAllowCopy(Boolean(result));
    });
  }, [formData.format]);

  const handleSave = useCallback(async () => {
    if ((formData.width || 640) <= 20) {
      new Notice(L.invalidWidth());
      return;
    }
    if (!root.current) return;

    setProcessing(true);
    try {
      await save(
        app,
        root.current.contentElement,
        title,
        formData.resolutionMode,
        formData.format,
        Platform.isMobile,
      );
    } catch {
      new Notice(L.saveFail());
    }
    setProcessing(false);
  }, [root, formData.resolutionMode, formData.format, title, formData.width]);
  const handleCopy = useCallback(async () => {
    if ((formData.width || 640) <= 20) {
      new Notice(L.invalidWidth());
      return;
    }
    if (!root.current) return;

    setProcessing(true);
    try {
      await copy(root.current.contentElement, formData.resolutionMode, formData.format);
    } catch {
      new Notice(L.copyFail());
    }

    setProcessing(false);
  }, [root, formData.resolutionMode, formData.format, title, formData.width]);

  const handleSaveAll = useCallback(async () => {
    if ((formData.width || 640) <= 20) {
      new Notice(L.invalidWidth());
      return;
    }
    if (!root.current) return;

    setProcessing(true);
    try {
      await saveAll(
        root.current,
        formData.format,
        formData.resolutionMode,
        formData.split.height,
        formData.split.overlap,
        formData.split.mode,
        app,
        title,
        getCanvasHeight(formData.width, formData.imageTemplate.ratio),
      );
    } catch {
      new Notice(L.copyFail());
    }
    setProcessing(false);
  }, [root, formData.format, formData.resolutionMode, formData.split, app, title, formData.imageTemplate, formData.width]);

  const propertyKeys = useMemo(() => {
    if (!frontmatter) {
      return [];
    }
    return Object.keys(frontmatter).filter(
      key => !['cssclasses', 'cssclass', 'position'].includes(key.toLowerCase()),
    );
  }, [frontmatter]);

  const propertyEntries = useMemo(() => propertyKeys.map(key => ({
    key,
    empty: isEmptyPropertyValue(frontmatter?.[key]),
  })), [propertyKeys, frontmatter]);

  const selectedPropertyKeys = parsePropertyFields(formData.metadataCard?.fields);
  const unavailableSelectedKeys = selectedPropertyKeys.filter(selected => {
    const entry = propertyEntries.find(
      item => item.key.toLowerCase() === selected.toLowerCase(),
    );
    return !entry || entry.empty;
  });

  const togglePropertyKey = useCallback((key: string) => {
    const current = parsePropertyFields(formData.metadataCard?.fields);
    const exists = current.some(item => item.toLowerCase() === key.toLowerCase());
    const next = exists
      ? current.filter(item => item.toLowerCase() !== key.toLowerCase())
      : [...current, key];
    setFormData({
      ...formData,
      metadataCard: {
        ...formData.metadataCard,
        fields: next.join(', '),
      },
    });
  }, [formData]);

  return (
    <div className='paper-shot-preview-root paper-shot-export-root'>
      <div className='paper-shot-export-body'>
        <aside className='paper-shot-export-sidebar'>
          <div className='paper-shot-export-scroll'>
            <section className='paper-shot-export-section'>
              <div className='paper-shot-export-section-title'>{L.setting.modal.basic()}</div>
              <FormItems
                formSchema={basicSchema}
                update={setFormData}
                settings={formData}
                app={app}
              />
            </section>
            <section className='paper-shot-export-section'>
              <div className='paper-shot-export-section-title'>{L.setting.modal.property()}</div>
              <FormItems
                formSchema={propertySchema.slice(0, 2)}
                update={setFormData}
                settings={formData}
                app={app}
              />
              {formData.metadataCard?.enable && (
                <div className='paper-shot-property-picker'>
                  <div className='setting-item-name'>
                    {L.setting.metadataCard.picker.label()}
                  </div>
                  <div className='setting-item-description'>
                    {L.setting.metadataCard.picker.description()}
                  </div>
                  {propertyEntries.length > 0 ? (
                    <div className='paper-shot-property-chips'>
                      {propertyEntries.map(({ key, empty }) => {
                        const selected = !empty && selectedPropertyKeys.some(
                          item => item.toLowerCase() === key.toLowerCase(),
                        );
                        return (
                          <button
                            key={key}
                            type='button'
                            disabled={empty}
                            aria-disabled={empty}
                            title={empty ? L.setting.metadataCard.picker.emptyValueHint() : undefined}
                            className={
                              'paper-shot-property-chip'
                              + (selected ? ' is-selected' : '')
                              + (empty ? ' is-empty' : '')
                            }
                            onClick={() => togglePropertyKey(key)}
                          >
                            {key}
                            {empty && (
                              <span className='paper-shot-property-chip-badge'>
                                {L.setting.metadataCard.picker.emptyBadge()}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className='paper-shot-property-picker-empty'>
                      {L.setting.metadataCard.picker.empty()}
                    </div>
                  )}
                  {propertyKeys.length > 0 && selectedPropertyKeys.length === 0 && (
                    <div className='paper-shot-property-picker-hint'>
                      {L.setting.metadataCard.picker.hint()}
                    </div>
                  )}
                  {unavailableSelectedKeys.length > 0 && (
                    <div className='paper-shot-property-picker-hint is-warning'>
                      {L.setting.metadataCard.picker.emptySelected({
                        fields: unavailableSelectedKeys.join(', '),
                      })}
                    </div>
                  )}
                </div>
              )}
              <FormItems
                formSchema={propertySchema.slice(2)}
                update={setFormData}
                settings={formData}
                app={app}
              />
            </section>
            <section className='paper-shot-export-section'>
              <div className='paper-shot-export-section-title'>{L.setting.modal.output()}</div>
              <FormItems
                formSchema={outputSchema}
                update={setFormData}
                settings={formData}
                app={app}
              />
            </section>
            <section className='paper-shot-export-section'>
              <div className='paper-shot-export-section-title'>{L.setting.userInfo.title()}</div>
              <FormItems
                formSchema={authorSchema}
                update={setFormData}
                settings={formData}
                app={app}
              />
            </section>
            <section className='paper-shot-export-section'>
              <div className='paper-shot-export-section-title'>{L.setting.watermark.title()}</div>
              <FormItems
                formSchema={watermarkSchema}
                update={setFormData}
                settings={formData}
                app={app}
              />
            </section>
          </div>
          <div className='paper-shot-export-sidebar-note'>{L.moreSetting()}</div>
        </aside>
        <div className='paper-shot-export-preview'>
          <div className='paper-shot-export-stage'>
            <div
              className='paper-shot-export-canvas'
              ref={previewOutRef}
              style={{
                cursor: isGrabbing ? 'grabbing' : 'grab',
              }}
            >
              {isLoading ? (
                <div className="paper-shot-loading">
                  <div className="paper-shot-loading-spinner"></div>
                  <div className="paper-shot-loading-text">{L.loading()}</div>
                </div>
              ) : (
                <TransformWrapper
                  minScale={calculateScale()}
                  maxScale={4}
                  pinch={{ step: 20 }}
                  doubleClick={{ mode: 'reset' }}
                  centerZoomedOut={false}
                  onPanning={() => {
                    setIsGrabbing(true);
                  }}
                  onPanningStop={() => {
                    setIsGrabbing(false);
                  }}
                  onTransformed={(e) => {
                    setScale(e.state.scale);
                  }}
                  initialScale={1}
                >
                  <TransformComponent
                    wrapperStyle={{
                      width: '100%',
                      height: mainHeight,
                    }}
                    contentStyle={{
                      border: '1px var(--divider-color) solid',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
                    }}
                  >
                    <Target
                      ref={root}
                      frontmatter={frontmatter}
                      markdownEl={markdownEl}
                      setting={formData}
                      metadataMap={metadataMap}
                      app={app}
                      title={title}
                      scale={scale}
                      isProcessing={processing}
                      onSplitChange={handleSplitChange}
                    ></Target>
                  </TransformComponent>
                </TransformWrapper>
              )}
            </div>
          </div>
          <div className='paper-shot-export-guide'>{L.guide()}</div>
        </div>
      </div>
      <footer className='paper-shot-export-footer'>
        <div className='paper-shot-export-footer-info'>
          {formData.split.mode !== 'none' && formData.split.mode !== 'hr' && (
            <span>{L.splitInfo({ rootHeight, splitHeight: formData.split.height, pages })}</span>
          )}
          {formData.split.mode === 'hr' && (
            <span>{L.splitInfoHr({ rootHeight, pages })}</span>
          )}
          {!allowCopy && (
            <span className='paper-shot-export-warning'>
              {L.notAllowCopy({ format: formData.format.replace(/\d$/, '').toUpperCase() })}
            </span>
          )}
        </div>
        <div className='paper-shot-export-footer-actions'>
          {pages === 1 && (
            <button onClick={handleCopy} disabled={processing || !allowCopy || isLoading}>
              {L.copy()}
            </button>
          )}
          <button
            className='mod-cta'
            onClick={() => pages === 1 ? handleSave() : handleSaveAll()}
            disabled={processing || isLoading}
          >
            {Platform.isMobile ? L.saveVault() : L.save()}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ModalContent;
