import styles from "./ProductPage.module.css";

import cartIcon from "../../assets/icon/icon-add-to-cart.svg";
import Cart from "../../component/Cart/Cart.jsx";

export default function ProductPage({ data }) {
  return (
    <div className={styles.desserts}>
      <div className={styles.desserts__wrapper}>
        <header>
          <h1 className={styles.desserts__title}>Desserts</h1>
        </header>

        <section className={styles.desserts__section}>
          {data.map((item, index) => {
            return (
              <div key={index} className={styles.desserts__item}>
                <div className={styles.desserts__imageWrapper}>
                  <picture>
                    <source
                      srcSet={item.image.desktop}
                      media="(min-width : 64em)"
                    />
                    <source
                      srcSet={item.image.tablet}
                      media="(min-width: 48em)"
                    />
                    <img
                      className={styles.desserts__image}
                      src={item.image.mobile}
                      alt={item.name}
                    />
                  </picture>
                </div>
                <div className={styles.desserts__info}>
                  <h2 className={styles.desserts__category}>{item.category}</h2>
                  <p className={styles.desserts__name}>{item.name}</p>
                  <p className={styles.desserts__price}>
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                <button className={styles.desserts__addToCart}>
                  <img src={cartIcon} alt="cart icon" />
                  Add to Cart
                </button>
              </div>
            );
          })}
        </section>
      </div>

      <Cart />
    </div>
  );
}
