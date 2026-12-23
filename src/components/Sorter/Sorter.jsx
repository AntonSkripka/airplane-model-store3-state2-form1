import { Component } from "react";
import css from "./Sorter.module.css";

export class Sorter extends Component {
    //! Локальний state компонента
    state = {
        inputSearchValue: "",
        radioButtonValue: "brief",
        placeholderInput: "Введіть назву ЛА"
    };

    componentDidUpdate(prevProps) {
        if (prevProps.clearTrigger !== this.props.clearTrigger) {
            this.setState({ inputSearchValue: "" });
        }
    }

    updatePlaceholer = (radioValue) => {
        switch (radioValue) {
            case "brief": 
                return "Введіть назву ЛА";
            case "nickname":
                return "Введіть прізвисько ЛА";
            case "countries":
                return  "Введіть країну виробник ЛА";
            case "year":
                return "Введіть рік випуску ЛА";
            default:
                return "Введіть назву ЛА";
        }
    }

    inputHandleChange = (e) => {
        let savePrevState;
        this.setState((prevState) => {
            savePrevState = prevState; 
            console.log(e);
            return { [e.target.name]: e.target.value }
            },
            () => {
                this.props.inputValue(savePrevState, this.state);
                this.setState({placeholderInput: this.updatePlaceholer(this.state.radioButtonValue)});
            });
    }

    // toClear = () => {
    //     console.log("Спрацювала очистка")
    //     this.setState((prev) => ({inputSearchValue: "", 
    //         isNeedToClear: !prev.isNeedToClear}));
    // }

    render() {
        const {
            inputSearchValue,
            radioButtonValue,
            placeholderInput
        } = this.state;
        console.log(this.props.clearTrigger);
        if (this.props.isNotRender) return null;
        // if (isNeedToClear) this.toClear();

        return (
            <div className={css.searchBox}>
                <h3 className={css.formTitle}>
                    Вибір параметра для пошуку/фільтрації:
                </h3>
                <div className="formRadioButton">
                <label>
                    <input
                        type="radio"
                        name="radioButtonValue"
                        value="brief"
                        onChange={this.inputHandleChange}
                        checked={"brief" === radioButtonValue}
                    />
                    Назва
                </label>
                <label>
                    <input
                        type="radio"
                        name="radioButtonValue"
                        value="nickname"
                        onChange={this.inputHandleChange}
                        checked={"nickname" === radioButtonValue}
                    />
                    Прізвисько
                </label>
                <label>
                    <input
                        type="radio"
                        name="radioButtonValue"
                        value="countries"
                        onChange={this.inputHandleChange}
                        checked={"countries" === radioButtonValue}
                    />
                    Країна виробник
                </label>
                <label>
                    <input
                        type="radio"
                        name="radioButtonValue"
                        value="year"
                        onChange={this.inputHandleChange}
                        checked={"year" === radioButtonValue}
                    />
                    Рік випуску
                </label>
                </div>
                <input
                    className={css.inputSearch}
                    name="inputSearchValue"
                    value={inputSearchValue}
                    onChange={this.inputHandleChange}
                    placeholder={placeholderInput}
                />
            </div>

        )
    }
}