import React, {
  type FC,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { type App, TFile, TFolder } from 'obsidian';
import L from 'src/L';
import { delay, isMarkdownFile } from 'src/utils';
import { saveMultipleFiles } from 'src/utils/capture';
import { formatAvailable } from 'src/settings';
import FormItems from '../common/form/FormItems';

const ModalContent: FC<{
  settings: ISettings;
  app: App;
  folder: TFolder;
  close: () => void;
}> = ({ settings, app, folder, close }) => {
  const [formData, setFormData] = useState<ISettings>(settings);
  const [fileList, setFileList] = useState<TFile[]>([]);
  const [selectFiles, setSelectFiles] = useState<TFile[]>([]);
  const [finished, setFinished] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);
  const hiddenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const exportAll = useCallback(async () => {
    if (running) {
      return;
    }

    setRunning(true);
    await saveMultipleFiles(
      selectFiles,
      formData,
      setFinished,
      app,
      folder.name,
      hiddenRef.current!,
    );
    setRunning(false);
    await delay(80);
    close();
  }, [
    running,
    selectFiles,
    setFinished,
    setRunning,
    formData,
    close,
    folder.name,
  ]);
  const formSchema: FormSchema<ISettings> = [
    {
      label: L.setting.recursive(),
      path: 'recursive',
      type: 'boolean',
    },
    {
      label: L.includingFilename(),
      path: 'showFilename',
      type: 'boolean',
    },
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
      label: L.setting.userInfo.show(),
      path: 'authorInfo.show',
      type: 'boolean',
    },
    {
      label: L.setting.watermark.enable.label(),
      path: 'watermark.enable',
      type: 'boolean',
    },
    {
      label: L.setting.format.title(),
      path: 'format',
      type: 'select',
      options: [
        { value: 'png0', text: 'png(normal)' },
        { value: 'png1', text: 'png(no background)' },
        { value: 'jpg', text: 'jpg' },
        { value: 'webp', text: 'webp' },
        { value: 'pdf', text: 'pdf' },
      ].filter(({ value }) => formatAvailable.contains(value as FileFormat)),
    },
  ];
  useEffect(() => {
    const fileList: TFile[] = [];
    if (formData.recursive) {
      const recursiveFileList = (folder: TFolder) => {
        folder.children.forEach(child => {
          if (child instanceof TFolder) {
            recursiveFileList(child);
          } else if (child instanceof TFile && isMarkdownFile(child)) {
            fileList.push(child);
          }
        });
      };

      recursiveFileList(folder);
    } else {
      for (const child of folder.children) {
        if (child instanceof TFile && isMarkdownFile(child)) {
          fileList.push(child);
        }
      }
    }

    setFileList(fileList);
  }, [formData.recursive, folder]);

  const selectAll = useCallback(() => {
    if (fileList.length === selectFiles.length) {
      setSelectFiles([]);
    } else {
      setSelectFiles(fileList);
    }
  }, [fileList, selectFiles]);

  useEffect(() => {
    const newSelectFiles = selectFiles.filter(file =>
      fileList.includes(file),
    );
    if (newSelectFiles.length !== selectFiles.length) {
      setSelectFiles(newSelectFiles);
    }
  }, [fileList, selectFiles]);

  return (
    <>
      <div className='paper-shot-hidden' ref={hiddenRef}></div>
      <div
        className='paper-shot-preview-root'
        style={{
          pointerEvents: running ? 'none' : 'unset',
          cursor: 'not-allowed',
        }}
      >
        <div className='paper-shot-preview-main'>
          <div className='paper-shot-preview-left'>
            <FormItems
              formSchema={formSchema}
              update={setFormData}
              settings={formData}
              app={app}
            />
          </div>
          <div
            className='paper-shot-preview-right'
            style={{ maxHeight: 320, overflowY: 'auto' }}
          >
            {fileList.length > 0 ? (
              <div>
                <div className='paper-shot-preview-file-item paper-shot-select-all'>
                  <input
                    type='checkbox'
                    checked={selectFiles.length === fileList.length}
                    onChange={selectAll}
                  />
                  <span className='paper-shot-filename'>{L.selectAll()}</span>
                  <span className='paper-shot-select-number'>
                    {selectFiles.length}/{fileList.length}
                  </span>
                </div>
                {fileList.map(file => (
                  <div
                    className='paper-shot-preview-file-item'
                    key={file.path}
                  >
                    <input
                      type='checkbox'
                      checked={selectFiles.includes(file)}
                      onChange={e => {
                        if (e.target.checked) {
                          setSelectFiles([...selectFiles, file]);
                        } else {
                          setSelectFiles(selectFiles.filter(f => f !== file));
                        }
                      }}
                    />
                    <span className='paper-shot-filename' title={file.path}>
                      {file.path}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div>{L.noMarkdownFile()}</div>
            )}
          </div>
        </div>
        <div
          className='paper-shot-preview-actions'
          style={{ justifyContent: 'space-around' }}
        >
          <div className='paper-shot-progress-bar' style={{ width: '40%' }}>
            <div
              className='paper-shot-progress-bar-inner'
              style={{
                width: `${selectFiles.length > 0 ? 100 * (finished / selectFiles.length) : 0
                  }%`,
              }}
            ></div>
          </div>
          <button disabled={selectFiles.length === 0} onClick={exportAll}>
            {L.exportAll()}
          </button>
        </div>
      </div>
    </>
  );
};

export default ModalContent;
