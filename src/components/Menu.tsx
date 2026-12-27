import type { CSSProperties, ReactNode } from 'react';
import placeholders from '../assets/optimized/placeholders.json';
import { DISHES, PROPS, type Places } from '../config/sofra';
import { t } from '../i18n';
import Photo, { type PhotoName } from './Photo';

/** Tabagin ekranda kapladigi en: telefon, tablet, genis ekran. */
const WIDTH = {
  dish: '(max-width: 37.49em) 46vw, 24vw',
  soup: '(max-width: 37.49em) 56vw, 31vw',
};

/** Tablette masa neredeyse kare: yatay fotografin yalniz ortasi gorunur, o yuzden daha buyugu iner. */
const WOOD = '(max-width: 37.49em) 100vw, (max-width: 68.74em) 230vw, 92vw';

type Named = [PhotoName, string][];

/** Bos ahsap masa. */
const Wood = () => <Photo name="masa" phone="masa-telefon" alt="" sizes={WOOD} className="wood" />;

/** Ana yemekler, corbalar, atistirmaliklar: tabaklar yan yana, her birinin altinda adi. Gorunmeyen bolumun fotograflari inmez. */
const Table = ({ items }: { items: string[][] }) => (
  <div className="table">
    <Wood />
    <ul className="plates">
      {(items as Named).map(([photo, name]) => (
        <li key={photo}>
          <Photo name={photo} alt="" sizes={WIDTH[items.length === 3 ? 'soup' : 'dish']} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  </div>
);

/** Esyanin yeri uc duzen icin de yazilir, hangisinin gecerli oldugunu style.css secer (.spread). */
const place = (photo: PhotoName, at: Places) => ({
  // Eni 0 olan esya o duzende cizilmez (style.css, .pecete); "0vw" yazilirsa tarayici genisligini 0 sayar.
  sizes: `(max-width: 37.49em) ${at[0][2] || 1}vw, (max-width: 68.74em) ${at[1][2] || 1}vw, ${at[2][2]}vw`,
  style: Object.fromEntries([
    ['--a', (placeholders[photo].height / placeholders[photo].width).toFixed(3)],
    ...at.flatMap((values, i) => values.map((value, j) => [`--${'xywr'[j]}${i + 1}`, value])),
  ]) as CSSProperties,
});

/**
 * Kahvalti: dort kisilik bir ailenin kurulu sofrasi (src/config/sofra.ts). Yemeklerin adi altinda yazar,
 * kisilerin tabagi, catal bicagi ve oteki caylar yalniz goze gorunur.
 */
const Breakfast = () => (
  <div className="table">
    <Wood />
    <div className="plates spread">
      <div aria-hidden="true">
        {PROPS.map(({ photo, at }, i) => {
          const { sizes, style } = place(photo, at);
          return (
            <div key={i} className={`thing ${photo}`} style={style}>
              <Photo name={photo} alt="" sizes={sizes} />
            </div>
          );
        })}
      </div>
      <ul>
        {(t.menu.breakfast.items as Named).map(([dish, name]) => {
          const { photo = dish, long, at } = DISHES[dish];
          const { sizes, style } = place(photo, at);
          return (
            <li key={dish} className="thing" style={style}>
              <Photo name={photo} alt="" sizes={sizes} />
              <span className={long}>{name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  </div>
);

type CategoryProps = { id: string; title: string; note?: string; open?: boolean; children: ReactNode };

/**
 * Kategori: dugmesi ve acilan sofrasi, ayni anda biri acik. Secim tarayicinin
 * kendi radyo dugmesi oldugu icin JavaScript inmeden de calisir, klavyede oklarla gezilir.
 */
const Category = ({ id, title, note, open, children }: CategoryProps) => (
  <>
    <input type="radio" name="menu" id={id} defaultChecked={open} />
    <label htmlFor={id}>{title}</label>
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
      <Category id="yumurta" title={t.menu.breakfast.title} open>
        <Breakfast />
      </Category>
      {t.menu.dishes.map(({ title, note, items }) => (
        <Category key={title} id={items[0][0]} title={title} note={note}>
          <Table items={items} />
        </Category>
      ))}
    </div>
  </section>
);

export default Menu;
