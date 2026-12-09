import { Component } from "react";
import { nanoid } from 'nanoid' //! для генерації Id елементів форми
import css from './ComplexForm.module.css';

const INITIAL_STATE = {
  inputLogin: "",
  inputPassword: "",
  experience: "junior",
  age: "",
  license: false
};


export class ComplexFormsGenerationIDRadioButtonCheckboxesSelect extends Component {
  state = { ...INITIAL_STATE };

  //! Для генерації Id елементів форми:
  //! Для кожного інпуту робимо окрему властивість класу:
  loginInputId = nanoid();
  passwordInputId = nanoid();


  //! Скидання state в початкове значення INITIAL_STATE
  reset = () => {
    this.setState({ ...INITIAL_STATE });
  };

  handleSubmit = event => {
    event.preventDefault();
    const { inputLogin, inputPassword } = this.state;
    console.log(`Login: ${inputLogin}, Password: ${inputPassword}`);

    this.props.onSubmit({ ...this.state });

    this.reset();  //! очищуємо поля всіх інпутів
  };

  // handleLoginChange = event => {
  //   console.log("event.currentTarget:", event.currentTarget);
  //   console.log("event.currentTarget.name:", event.currentTarget.name);
  //   console.log("event.currentTarget.value:", event.currentTarget.value);

  //   const login = event.currentTarget.value;
  //   this.setState({ inputLogin: login })
  // }

  // handlePasswordChange = event => {
  //   console.log("event.currentTarget:", event.currentTarget);
  //   console.log("event.currentTarget.name:", event.currentTarget.name);
  //   console.log("event.currentTarget.value:", event.currentTarget.value);

  //   const password = event.currentTarget.value;
  //   this.setState({ inputPassword: password })
  // }

  handleChange = event => {
    console.log("event.currentTarget:", event.currentTarget);
    console.log("event.currentTarget.name:", event.currentTarget.name);
    console.log("event.currentTarget.value:", event.currentTarget.value);
    console.log("event.currentTarget.checked:", event.currentTarget.checked);

    //! Використовуємо властивості об'єкта, що обчислюються
    // this.setState({
    //   [event.currentTarget.name]: event.currentTarget.value
    // });

    //! Деструктуризуємо:
    const { name, value, checked } = event.currentTarget;
    const valueByCondition = (name === "license") ? checked : value //? модернізація для Чекбокс
    console.log(valueByCondition);
    //! Зберігаємо значення інпутів в state
    this.setState({
      [name]: valueByCondition,
    });
  };


  render() {
    const {
      inputLogin,
      inputPassword,
      experience,
      age,
      license
    } = this.state;

    console.log("----------------------------------------------");
    console.log("Значення inputLogin:", inputLogin);
    console.log("Значення inputPassword:", inputPassword);
    console.log("Значення experience:", experience);
    console.log("Значення age:", age);
    console.log("______________________________________________");

    return (
      <form
        className={css.loginForm}
        onSubmit={this.handleSubmit}
      >
        <label
          className={css.loginFormLabel}
          htmlFor={this.loginInputId} //? для генерації Id елементів форми
        >
          Логін:
        </label>
        <input
          className={css.loginFormInput}
          type="text"
          name="inputLogin"
          id={this.loginInputId} //? для генерації Id елементів форми
          value={inputLogin}
          onChange={this.handleChange}
        />

        <label
          className={css.loginFormLabel}
          htmlFor={this.passwordInputId} //* для генерації Id елементів форми
        >
          Пароль:
        </label>
        <input
          className={css.loginFormInput}
          type="password"
          name="inputPassword"
          id={this.passwordInputId} //* для генерації Id елементів форми
          value={inputPassword}
          onChange={this.handleChange}
        />

        {/*//! + 4.4.5.Радіокнопки */}
        <label>
          Junior
          <input
            type="radio"
            name="experience"
            onChange={this.handleChange}
            value="junior"
            checked={"junior" === experience}
          />
        </label>

        <label>
          Middle
          <input
            type="radio"
            name="experience"
            onChange={this.handleChange}
            value="middle"
            checked={"middle" === experience}
          />
        </label>

        <label>
          Senior
          <input
            type="radio"
            name="experience"
            value="senior"
            onChange={this.handleChange}
            checked={"senior" === experience}
          />
        </label>

        {/*//! + 4.4.7.Селект */}
        <label>
          Ваш вік
          <select
            name="age"
            onChange={this.handleChange}
            value={age}
          >
            <option value="" disabled>...</option>
            <option value="18-25">18-25</option>
            <option value="26-35">26-35</option>
            <option value="36+">36+</option>
          </select>
        </label>

        {/*//! + 4.4.6.Чекбокс */}
        <label>
          Згоден з умовами
          <input
            type="checkbox"
            name="license"
            // value={licence} //? потрібно лише для роботи з множинними чекбоксами.
            checked={license}
            // onChange={this.handleChangeCheckbox}
            onChange={this.handleChange} //? модернізація для Чекбокс
          />
        </label>



        <button
          className={css.loginButton}
          type="submit"
          disabled={!license} //! блокування кнопки чекбоксом
        >
          Login
        </button>
      </form>
    );
  }
};