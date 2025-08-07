import styles from "./ProductPage.module.css";
import { useState, useEffect } from "react";

import cartIcon from "../../assets/icon/icon-add-to-cart.svg";
import Cart from "../../component/Cart/Cart.jsx";
import checkIcon from "../../assets/icon/icon-order-confirmed.svg";

export default function ProductPage({ dataArr, setDataArr }) {
  const [cart, setCart] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [orderedMessage, setOrderedMessage] = useState(false);

  const addToCart = (index) => {
    setDataArr((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, toCart: true, quantity: 1 } : item
      )
    );
  };

  const increaseQuantity = (index) => {
    setDataArr((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (index) => {
    setDataArr((prev) => {
      const newDataArr = prev.map((item, i) => {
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
  };

  const newOrder = () => {
    setCart([]);
    setDataArr((prev) =>
      prev.map((item) => {
        return { ...item, quantity: 0, toCart: false };
      })
    );
    setOrderedMessage(false);
  };

  const keyDown = (e, func) => {
    if (e.key === "Enter" || e.key === " ") {
      func();
    }
  };

  useEffect(() => {
    const filteredArr = dataArr.filter((item) => item.toCart === true);
    const total = filteredArr.reduce(
      (curr, item) => curr + item.quantity * item.price,
      0
    );

    setCart(filteredArr);
    setTotalAmount(total);
  }, [dataArr]);

  return (
    <div className={styles.desserts}>
      <div
        className={
          orderedMessage ? styles.desserts__overlay : styles.desserts__noOverlay
        }
      >
        <div className={styles.desserts__overlayContent}>
          <header className={styles.overlay__header}>
            <div>
              <img src={checkIcon} alt="order confirmed" />
            </div>
            <h1 className={styles.overlay__title}>Order Confirmed</h1>
            <p className={styles.overlay__subtitle}>
              We hope you enjoy your food!
            </p>
          </header>

          <section className={styles.overlay__section}>
            <ul className={styles.overlay__list}>
              {cart.map((item, index) => {
                return (
                  <div key={item.id} className={styles.overlay__itemWrapper}>
                    {index !== 0 && <hr className={styles.overlay__break} />}
                    <li key={item.id} className={styles.overlay__item}>
                      <div className={styles.overlay__itemContent}>
                        <img src={item.image.thumbnail} alt="item thumbnail" />
                        <div className={styles.overlay__itemInfo}>
                          <p className={styles.overlay__itemName}>
                            {item.name}
                          </p>
                          <div className={styles.overlay__itemDetails}>
                            <p className={styles.overlay__itemQuantity}>
                              {item.quantity}x
                            </p>
                            <p className={styles.overlay__price}>
                              @ ${item.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                      <p className={styles.overlay__itemTotal}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </li>
                  </div>
                );
              })}
            </ul>

            <hr className={styles.overlay__break} />

            <div className={styles.overlay__total}>
              <p className={styles.overlay__totalLabel}>Order Total</p>
              <p className={styles.overlay__totalAmount}>
                ${totalAmount.toFixed(2)}
              </p>
            </div>
          </section>

          <button
            aria-label="new order"
            className={styles.overlay__newOrder}
            onClick={newOrder}
          >
            Start New Order
          </button>
        </div>
      </div>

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
                  aria-label="add to cart"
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
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) =>
                          keyDown(e, () => decreaseQuantity(index))
                        }
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="10"
                          height="2"
                          fill="none"
                          viewBox="0 0 10 2"
                        >
                          <path fill="#fff" d="M0 .375h10v1.25H0V.375Z" />
                        </svg>
                      </div>
                      <p>{item.quantity}</p>
                      <div
                        className={styles.desserts__quantityButton}
                        onClick={() => increaseQuantity(index)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) =>
                          keyDown(e, () => increaseQuantity(index))
                        }
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="10"
                          height="10"
                          fill="none"
                          viewBox="0 0 10 10"
                        >
                          <path
                            fill="#fff"
                            d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"
                          />
                        </svg>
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

      <Cart
        cart={cart}
        totalAmount={totalAmount}
        setDataArr={setDataArr}
        setOrderedMessage={setOrderedMessage}
        keyDown={keyDown}
      />
    </div>
  );
}
