import styles from "./Cart.module.css";

import emptyImg from "../../assets/images/illustration-empty-cart.svg";

export default function Cart() {
  return (
    <>
      <section className={styles.cart}>
        <h2 className={styles.cart__title}>Your Cart (0)</h2>
        <div className={styles.cart__empty}>
          <img src={emptyImg} alt="empty cart icon" />
          <p className={styles.cart__emptyText}>
            Your added items will appear here
          </p>
        </div>
      </section>
    </>
  );
}
