/* eslint-disable @typescript-eslint/naming-convention */
import { split } from 'lodash';
import type { BaseTranslation } from '../i18n-types';

const hu = {
  command: 'Exportálás képként',
  noActiveFile: 'Kérlek, először nyiss meg egy cikket!',
  imageExportPreview: 'Kép export előnézet',
  copiedSuccess: 'Vágólapra másolva',
  copy: 'Másolás vágólapra',
  copyFail: 'A másolás sikertelen',
  notAllowCopy: 'A {format} formátum közvetlen másolása nem engedélyezett',
  save: 'Kép mentése',
  saveSuccess: 'A kép exportálva és mentve mint {filePath: string}.',
  saveFail: 'A kép mentése sikertelen',
  saveVault: 'Mentés a Vaultba',
  includingFilename: 'Fájlnév hozzáadása címként',
  imageWidth: 'Képszélesség',
  exportImage: 'Exportálás képként',
  exportSelectionImage: 'Kijelölés exportálása képként',
  exportFolder: 'Az összes jegyzet exportálása képként',
  invalidWidth: 'Kérlek, adj meg egy ésszerű szélességi értéket.',
  resolutionMode: 'Felbontás módja',
  moreSetting:
    'További részletes beállítások a `PaperShot` bővítmény beállításaiban találhatóak.',
  guide: 'Húzással mozgatható, görgetéssel vagy csipetmozdulattal zoomolható, dupla kattintással visszaállítható.',
  copyNotAllowed: 'A pdf formátum másolása nem támogatott',
  exportAll: 'Kiválasztott jegyzetek exportálása',
  noMarkdownFile: 'Nincsenek markdown fájlok az aktuális könyvtárban',
  selectAll: 'Összes kiválasztása',
  setting: {
    modal: {
      basic: 'Basic',
      property: 'Property card',
      output: 'Output',
    },
    metadataCard: {
      label: 'Property card (selective display)',
      description: 'Selectively display note properties on the exported image with a polished layout.',
      fields: {
        label: 'Properties to show',
        description: 'Enter property names separated by commas, e.g. source, author. Leave empty to show nothing.',
      },
      position: {
        label: 'Display position',
        top: 'Below title',
        bottom: 'End of content',
      },
      style: {
        label: 'Layout style',
        card: 'Card',
        inline: 'Inline pills',
      },
      picker: {
        emptyBadge: 'Empty',
        emptyValueHint: 'This property has no value to display',
        emptySelected: 'These properties have no value in this note and will not be shown: {fields}',
        label: 'Pick properties from this note',
        description: 'Click a property to add or remove it; the order shown is the display order.',
        empty: 'This note has no displayable properties',
        hint: 'No property card will be shown when nothing is selected.',
      },
    },
    title: 'PaperShot',
    imageWidth: {
      label: 'Alapértelmezett exportált képszelesség',
      description:
        'Állítsd be az exportált kép szélességét pixelben. Az alapértelmezett érték 640px.',
    },
    split: {
      title: 'Kép felosztás',
      mode: {
        label: 'Felosztás módja',
        description: 'Válaszd ki, hogyan szeretnéd felosztani a képet, és hogyan szeretnéd felosztani. A rögzített magasság azt jelenti, hogy a felosztott képek mindegyike egy rögzített magassággal rendelkezik, amely lehet, hogy levágja a szöveget a felosztási pontokban. A vízszintes szabvány azt jelenti, hogy a kép a dokumentum vízszintes szabványai szerint oszlik meg. Az automatikus felosztás azt jelenti, hogy a kép a bekezdések szerint oszlik meg, hogy elkerüld a bekezdés levágását, és a magasság a lehető legközelebb legyen a felosztási magassághoz.',
        none: 'Nincs felosztás',
        fixed: 'Rögzített magasság',
        hr: 'Vízszintes szabvány',
        auto: 'Automatikus felosztás',
      },
      height: {
        label: 'Felosztott kép magassága',
        description: 'Állítsd be az egyes felosztott képek magasságát pixelben. Az alapértelmezett érték 1000px.',
      },
      overlap: {
        label: 'Felosztott képek átfedése',
        description: 'Állítsd be a szomszédos felosztott képek átfedését pixelben, hogy elkerüld a tartalom levágását. Az alapértelmezett érték 40px.',
      },
    },
    filename: {
      label: 'Fájlnév hozzáadása címként',
      description:
        'Állítsd be, hogy a fájlnév hozzá legyen-e adva címként. Amikor az Obsidian megjeleníti a dokumentumot, a fájlnév h1 címként jelenik meg. Néha ez nem kívánatos, és így dupla címeket kaphatsz.',
    },
    '2x': {
      label: '2x felbontású kép engedélyezése',
      description:
        'Állítsd be, hogy engedélyezve legyen-e a 2x felbontású kép. A 2x felbontású képek élesebbnek tűnnek, és jobb felhasználói élményt nyújtanak magas PPI-jű kijelzőkön, mint amilyenek a smartphone-ok. Azonban a hátránya, hogy a képfájlok mérete nagyobb lesz.',
    },
    metadata: {
      label: 'Metaadatok megjelenítése',
    },
    format: {
      title: 'Kimeneti fájl formátum',
      description:
        'Az alapértelmezett PNG formátumú képeknek meg kell felelniük a legtöbb igénynek, de a felhasználói forgatókönyvek jobb támogatása érdekében: 1. Támogatás normál és átlátszó háttérrel rendelkező képek exportálására; 2. JPG képek exportálásának támogatása a kisebb fájlméret elérése érdekében, bár lehet, hogy közvetlenül nem másolható a vágólapra; 3. Egyoldalas PDF formátumra való exportálás támogatása, amely eltér a szokásos PDF papírformátumoktól, kérlek, légy óvatos a használatakor.',
      png0: '.png - alapértelmezett',
      png1: '.png - átlátszó háttérrel',
      jpg: '.jpg - JPG formátumú kép',
      pdf: '.pdf - egyoldalas PDF',
    },
    quickExportSelection: {
      label: 'Gyors exportálás kiválasztásra',
      description: 'Ha engedélyezve van, a konfigurációs folyamat figyelmen kívül lesz hagyva, amikor kiválasztott jegyzetek exportálásra kerülnek, és az exportált kép közvetlenül a vágólapra másolódik.',
    },
    userInfo: {
      title: 'Szerzői információ',
      show: 'Szerzői információ megjelenítése',
      avatar: {
        title: 'Avatar',
        description: 'Négyzetes képek használata ajánlott',
      },
      name: 'Szerző neve',
      position: 'Megjelenítés helye',
      remark: 'További szöveg',
      align: 'Igazítás',
      removeAvatar: 'Avatar eltávolítása',
    },
    watermark: {
      title: 'Vízjel',
      enable: {
        label: 'Vízjel engedélyezése',
        description:
          'Vízjel engedélyezése, támogat szöveges és képes vízjeleket.',
      },
      type: {
        label: 'Vízjel típusa',
        description: 'Állítsd be a vízjel típusát, szöveg vagy kép.',
        text: 'Szöveg',
        image: 'Kép',
      },
      text: {
        content: 'Szöveg tartalma',
        fontSize: 'Vízjel betűmérete',
        color: 'Vízjel szövegének színe',
      },
      image: {
        src: {
          label: 'Kép URL',
          upload: 'Kép feltöltése',
          select: 'Kiválasztás a Vaultból',
        },
      },
      opacity: 'Vízjel átlátszósága (0 átlátszó, 1 nem átlátszó)',
      rotate: 'Vízjel forgatása (fokban)',
      width: 'Vízjel szélessége',
      height: 'Vízjel magassága',
      x: 'Vízjel vízszintes távolsága',
      y: 'Vízjel függőleges távolsága',
    },
    preview: 'Vízjel előnézet',
    reset: 'Alapértelmezettek visszaállítása',
    recursive: 'Jegyzetek bevonása az almappákból',
  },
  imageSelect: {
    search: 'Keresés',
    select: 'Kiválasztás',
    cancel: 'Mégse',
    empty: 'Nem található kép',
  },
  confirm: 'Megfelelő',
  cancel: 'Mégse',
  imageUrl: 'Kép URL',
  splitInfo: 'A kép teljes magassága {rootHeight}px, és a felosztás magassága {splitHeight}px, így {pages} kép lesz generálva.',
  splitInfoHr: 'A kép teljes magassága {rootHeight}px, és a felosztás magassága {splitHeight}px, így {pages} kép lesz generálva.',
} satisfies BaseTranslation;

export default hu;
