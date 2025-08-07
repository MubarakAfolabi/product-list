import styles from "./Cart.module.css";

import emptyImg from "../../assets/images/illustration-empty-cart.svg";
import deleteIcon from "../../assets/icon/icon-remove-item.svg";
import carbonNeutalIcon from "../../assets/icon/icon-carbon-neutral.svg";
import { useEffect, useState } from "react";

export default function Cart({ dataArr, setDataArr }) {
  const [cart, setCart] = useState([]);
  const [totalAmount, setTotalAmount] = useState();

  const deleteItem = (id) => {
    setDataArr((prev) =>
      prev.map((item) =>
        id === item.id ? { ...item, quantity: 0, toCart: false } : item
      )
    );
  };

  useEffect(() => {
    const filteredArr = dataArr.filter((item) => item.toCart === true);
    const total = cart.reduce(
      (curr, item) => curr + item.quantity * item.price,
      0
    );

    setCart(filteredArr);
    setTotalAmount(total);
  }, [dataArr, cart]);

  return (
    <>
      <section className={styles.cart}>
        <h2 className={styles.cart__title}>Your Cart({cart.length})</h2>
        {cart.length === 0 ? (
          <div className={styles.cart__empty}>
            <img src={emptyImg} alt="empty cart icon" />
            <p className={styles.cart__emptyText}>
              Your added items will appear here
            </p>
          </div>
        ) : (
          <>
            <ul className={styles.cart__list}>
              {cart.map((item, index) => {
                return (
                  <div key={item.id} className={styles.cart__itemWrapper}>
                    {index !== 0 && <hr className={styles.cart__break} />}
                    <li className={styles.cart__item}>
                      <div className={styles.cart__itemInfo}>
                        <h3 className={styles.cart__itemName}>{item.name}</h3>
                        <div className={styles.cart__itemDetails}>
                          <p className={styles.cart__quantity}>
                            {item.quantity}x
                          </p>
                          <p className={styles.cart__price}>
                            @ ${item.price.toFixed(2)}
                          </p>
                          <p className={styles.cart__itemTotal}>
                            ${(item.quantity * item.price).toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <div
                        className={styles.cart__delete}
                        onClick={() => deleteItem(item.id)}
                      >
                        <img src={deleteIcon} alt="delete item" />
                      </div>
                    </li>
                  </div>
                );
              })}
            </ul>

            <hr className={styles.cart__break} />

            <div className={styles.cart__summary}>
              <p className={styles.cart__summaryText}>Order Total</p>
              <p className={styles.cart__summaryTotal}>
                ${totalAmount.toFixed(2)}
              </p>
            </div>

            <div className={styles.cart__note}>
              <img src={carbonNeutalIcon} alt="carbon neutral icon" />
              <p className={styles.cart__noteText}>
                This is a <span>carbon-neutral</span> delivery
              </p>
            </div>

            <button className={styles.cart__confirmButton}>
              Confirm Order
            </button>
          </>
        )}
      </section>
    </>
  );
}
