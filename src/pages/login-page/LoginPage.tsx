import { useForm } from "react-hook-form";
import { Link, Navigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import styles from "./LoginPage.module.css";
import { Button } from "shared/ui/button/Button";
import { Input } from "shared/ui/Input/Input";
import { AppDispatch, RootState } from "app/store";
import { loginThunk } from "entities/user/model/userSlice";

export const authFormSchema = z.object({
  login: z
    .string()
    .min(1, "Логин не должен быть пустым")
    .regex(
      /^\w+$/,
      "Неверно заполнен логин. Логин должен содержать буквы и цифры"
    )
    .min(3, "Логин должен быть длиннее 3 символов")
    .max(15, "Логин не должен быть длиннее 15 символов"),

  password: z
    .string()
    .min(1, "Пароль не должен быть пустым")
    .regex(
      /^[\w#%!]+$/,
      "Неверно заполнен пароль, допускаются только буквы, цифры и знаки # %"
    )
    .min(6, "Пароль должен быть длиннее 6 символов")
    .max(30, "Пароль не должен быть длиннее 30 символов"),
});

const AuthPageContainer = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      login: "",
      password: "",
    },
    resolver: zodResolver(authFormSchema),
  });

  const dispatch = useDispatch<AppDispatch>();
  const { currentUser, status, error } = useSelector(
    (state: RootState) => state.user
  );

  const onSubmit = ({
    login,
    password,
  }: {
    login: string;
    password: string;
  }) => {
    dispatch(loginThunk({ login, password }));
  };

  const formError = errors?.login?.message || errors?.password?.message;
  const errorMessage = formError || error;

  // Redirect if user is already logged in
  if (currentUser) {
    return <Navigate to={"/"} />;
  }
  return (
    <div className="container">
      <h2>Вход</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input type="text" placeholder="Логин" {...register("login")} />
        <Input type="password" placeholder="Пароль" {...register("password")} />
        <Button
          type="submit"
          disabled={Boolean(formError) || status === "loading"}
        >
          {status === "loading" ? "Вход..." : "Войти"}
        </Button>
        {errorMessage && <p>{errorMessage}</p>}
        <Link to={"/register"} className={styles.link}>
          Нет аккаунта? Зарегистрироваться
        </Link>
      </form>
    </div>
  );
};

export default AuthPageContainer;
