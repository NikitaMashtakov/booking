import { type FC } from "react";
import styles from "./Header.module.css";
import { Button } from "shared/ui/button/Button";
import { Link } from "react-router";
import logo from "assets/logo.svg";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "app/store";
import { logoutThunk } from "entities/user/model/userSlice";
// type HeaderProps = {
//   title: string;
// };

export const Header: FC = () => {
  const { currentUser } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch<AppDispatch>();
  return (
    <header className={styles.header}>
      <Link to="/">
        <img src={logo} alt="logo" />
      </Link>
      <div className={styles.header__buttons}>
        {!currentUser?.role.includes("host") && (
          <Button>Станьте хозяином</Button>
        )}
        {currentUser ? (
          <>
            <Button>
              <Link to="/account">{currentUser.login}</Link>
            </Button>
            <Button onClick={() => dispatch(logoutThunk())}>Выйти</Button>
          </>
        ) : (
          <>
            <Button>
              <Link to="/login">Войти</Link>
            </Button>
            <Button>
              <Link to="/register">Зарегистрироваться</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  );
};
