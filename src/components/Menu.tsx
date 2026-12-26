import type { ReactNode } from 'react';
import { t } from '../i18n';
import Photo, { type PhotoName } from './Photo';

/** Kahvalti sofrasinda buyuk duran tabaklar (style.css, .spread). Kalanlar kucuk. */
const SIZES: Partial<Record<PhotoName, 'large' | 'medium'>> = {
  yumurta: 'large',
  ekmek: 'large',
  borek: 'medium',
  patates: 'medium',
  recel: 'medium',
  kahve: 'medium',
  cay: 'medium',
};

/** Tabagin ekranda kapladigi en: telefon, tablet, genis ekran. Uc recel tek fotografta, yan yana. */
const WIDTH = {
  small: '(max-width: 37.49em) 31vw, (max-width: 68.74em) 16vw, 10vw',
  medium: '(max-width: 37.49em) 46vw, (max-width: 68.74em) 32vw, 17vw',
  large: '(max-width: 37.49em) 46vw, (max-width: 68.74em) 32vw, 18vw',
  jams: '(max-width: 37.49em) 98vw, (max-width: 68.74em) 42vw, 27vw',
  dish: '(max-width: 37.49em) 46vw, 24vw',
  soup: '(max-width: 37.49em) 56vw, 31vw',
};

/** Tablette masa neredeyse kare: yatay fotografin yalniz ortasi gorunur, o yuzden daha buyugu iner. */
const WOOD = '(max-width: 37.49em) 100vw, (max-width: 68.74em) 230vw, 92vw';

type TableProps = { items: string[][]; spread?: boolean };

/**
 * Sofra: bos ahsap masa, ustunde gercek fotograftan kesilmis tabaklar, her birinin altinda adi.
 * Kahvaltida tabaklarin masadaki yerleri belli (style.css, .spread), diger bolumlerde yan yana.
 * Gorunmeyen bolumun fotograflari inmez.
 */
const Table = ({ items, spread }: TableProps) => {
  const sizes = (photo: PhotoName) => {
    if (!spread) return WIDTH[items.length === 3 ? 'soup' : 'dish'];
    return WIDTH[photo === 'recel' ? 'jams' : SIZES[photo] ?? 'small'];
  };

  return (
    <div className="table">
      <Photo name="masa" phone="masa-telefon" alt="" sizes={WOOD} className="wood" />
      <ul className={spread ? 'plates spread' : 'plates'}>
        {(items as [PhotoName, string][]).map(([photo, name]) => (
          <li key={photo} className={spread ? SIZES[photo] : undefined} style={spread ? { gridArea: photo } : undefined}>
            <Photo name={photo} alt="" sizes={sizes(photo)} />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

type CategoryProps = { photo: PhotoName; title: string; note?: string; open?: boolean; children: ReactNode };

/**
 * Kategori: tabakli dugmesi ve acilan sofrasi, ayni anda biri acik. Secim tarayicinin
 * kendi radyo dugmesi oldugu icin JavaScript inmeden de calisir, klavyede oklarla gezilir.
 */
const Category = ({ photo, title, note, open, children }: CategoryProps) => (
  <>
    <input type="radio" name="menu" id={photo} defaultChecked={open} />
    <label htmlFor={photo}>
      <Photo name={photo} alt="" sizes="72px" />
      {title}
    </label>
    <div className="category">
      {children}
      {note && <p>{note}</p>}
    </div>
  </>
);

/**
 * Yemeklerin hepsi gercek fotograf: misafir, onune gelecek tabagi gorsun (DESIGN.md, "Fotograflar").
 * Basligi yalniz ekran okuyucu okur. Goze gorunse kendi basina bir satir kaplardi, dugmeler menu oldugunu zaten soyluyor.
 */
const Menu = () => (
  <section id="menu" className="menu" aria-labelledby="menu-baslik">
    <h2 id="menu-baslik" className="unseen">
      {t.menu.title}
    </h2>
    <div className="categories" role="radiogroup" aria-label={t.menu.label}>
      <Category photo="yumurta" title={t.menu.breakfast.title} open>
        <Table items={t.menu.breakfast.items} spread />
      </Category>
      {t.menu.dishes.map(({ title, note, items }) => (
        <Category key={title} photo={items[0][0] as PhotoName} title={title} note={note}>
          <Table items={items} />
        </Category>
      ))}
    </div>
  </section>
);

export default Menu;
