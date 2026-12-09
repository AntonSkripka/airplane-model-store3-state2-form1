// console.log(
//   "%c 4.4.1.Неконтрольовані елементи форм",
//   "color: white; background-color: #D33F49",
// );

import React, { Component } from "react";
import { ComplexForm } from "../ComplexForm/ComplexForm";
import { ComplexFormGenerationID } from "../ComplexFormsGenerationID/ComplexFormGenerationID";
import { ComplexFormsGenerationIDRadioButton } from "../ComplexFormsGenerationIDRadioButton/ComplexFormsGenerationIDRadioButton";
import { ComplexFormsGenerationIDRadioButtonCheckboxesSelect } from "../ComplexFormsGenerationIDRadioButtonCheckboxesSelect/ComplexFormsGenerationIDRadioButtonCheckboxesSelect";
import css from "./AppUncontrolledElementsForm.module.css";
const INITIAL_STATE = {
  inputLogin: "",
  inputPassword: "",
  experience: "junior",
  age: ""
};


export class AppComplexForm extends Component {
  state = { ...INITIAL_STATE };

  //! Скидання state в початкове значення INITIAL_STATE
  // reset = () => {
  //   this.setState({ ...INITIAL_STATE });
  // };

  // handleSubmit = event => {
  //   event.preventDefault();
  //   const { inputLogin, inputPassword } = this.state;
  //   console.log(`Login: ${inputLogin}, Password: ${inputPassword}`);

  //   this.props.onSubmit({ ...this.state });

  //   this.reset();  //! очищуємо поля всіх інпутів
  // };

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

  // handleChange = event => {
  //   console.log("event.currentTarget:", event.currentTarget);
  //   console.log("event.currentTarget.name:", event.currentTarget.name);
  //   console.log("event.currentTarget.value:", event.currentTarget.value);

  //   //! Використовуємо властивості об'єкта, що обчислюються
  //   // this.setState({
  //   //   [event.currentTarget.name]: event.currentTarget.value
  //   // });

  //   //! Деструктуризуємо:
  //   const { name, value } = event.currentTarget;
  //   //! Зберігаємо значення інпутів в state
  //   this.setState({
  //     [name]: value,
  //   });
  // };

  onSubmitForm = (values) => {
    this.setState({ ...values });
    console.log(values);
  }


  render() {
    const {
      inputLogin,
      inputPassword,
      experience,
      age
    } = this.state;

    console.log("----------------------------------------------");
    console.log("✅Значення в App formInputLogin:", inputLogin);
    console.log("✅Значення в App formInputPassword:", inputPassword);
    console.log("✅Значення в App formexperience:", experience);
    console.log("✅Значення в App formage:", age);
    console.log("______________________________________________");

    return (
      <>
      {/* <ComplexForm onSubmit={this.onSubmitForm} /> */}
      {/* <ComplexFormGenerationID onSubmit={this.onSubmitForm} />
      <ComplexFormGenerationID onSubmit={this.onSubmitForm} /> */}
      {/* <ComplexFormsGenerationIDRadioButton onSubmit={this.onSubmitForm}/> */}
      <ComplexFormsGenerationIDRadioButtonCheckboxesSelect onSubmit={this.onSubmitForm}/>
      </>
    )
  }
};
