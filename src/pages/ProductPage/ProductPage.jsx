import styles from "./ProductPage.module.css";

import cartIcon from "../../assets/icon/icon-add-to-cart.svg";
import Cart from "../../component/Cart/Cart.jsx";
import { useEffect, useState } from "react";

import minusIcon from "../../assets/icon/icon-decrement-quantity.svg";
import addIcon from "../../assets/icon/icon-increment-quantity.svg";

export default function ProductPage({ dataArr, setDataArr }) {
  const [cartArr, setCartArr] = useState([]);

  const addToCart = (index) => {
    let newDataArr;

    setDataArr((prev) => {
      newDataArr = prev.map((item, i) =>
        i === index ? { ...item, toCart: true, quantity: 1 } : item
      );
      return newDataArr;
    });

    setCartArr((prev) => [...prev, newDataArr[index]]);
  };

  const increaseQuantity = (index) => {
    let newDataArr;

    setDataArr((prev) => {
      newDataArr = prev.map((item, i) =>
        i === index ? { ...item, quantity: item.quantity + 1 } : item
      );

      return newDataArr;
    });

    setCartArr((prev) =>
      prev.map((item) =>
        item.id === newDataArr[index].id ? { ...newDataArr[index] } : item
      )
    );
  };

  const decreaseQuantity = (index) => {
    let newDataArr;

    setDataArr((prev) => {
      newDataArr = prev.map((item, i) => {
        if (i === index) {
          const newQuantity = item.quantity - 1;
          return {
            ...item,
            quantity: newQuantity,
            toCart: newQuantity === 0 ? false : true,
          };
        }
        return item;
      });
      return newDataArr;
    });

    setCartArr((prev) => {
      if (newDataArr[index].toCart === false) {
        return prev.filter((item) => item.id !== newDataArr[index].id);
      } else {
        return prev.map((item) =>
          item.id === newDataArr[index].id ? { ...newDataArr[index] } : item
        );
      }
    });
  };

  useEffect(() => {
    console.log(cartArr);
  }, [dataArr]);

  return (
    <div className={styles.desserts}>
      <div className={styles.desserts__wrapper}>
        <header>
          <h1 className={styles.desserts__title}>Desserts</h1>
        </header>

        <section className={styles.desserts__section}>
          {dataArr.map((item, index) => {
            return (
              <div key={item.id} className={styles.desserts__item}>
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

                <button
                  className={
                    item.toCart
                      ? styles.desserts__addToCartActive
                      : styles.desserts__addToCart
                  }
                  onClick={() => {
                    if (item.toCart === false) {
                      addToCart(index);
                    }
                  }}
                >
                  {item.toCart ? (
                    <>
                      <div
                        className={styles.desserts__quantityButton}
                        onClick={() => decreaseQuantity(index)}
                      >
                        <img src={minusIcon} alt="decrease item" />
                      </div>
                      <p>{item.quantity}</p>
                      <div
                        className={styles.desserts__quantityButton}
                        onClick={() => increaseQuantity(index)}
                      >
                        <img src={addIcon} alt="increase item" />
                      </div>
                    </>
                  ) : (
                    <>
                      <img src={cartIcon} alt="cart icon" />
                      Add to Cart
                    </>
                  )}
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
