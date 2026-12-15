import { Component } from "react";
import css from "./Sorter.module.css";

export class Sorter extends Component {
    //! Локальний state компонента
    state = {
        inputSearchValue: "",
    };

    inputHandleChange = (e) => {
        this.setState({inputSearchValue: e.currentTarget.value}, () => this.props.inputValue(this.state.inputSearchValue));
    }

    render() {
        const { inputSearchValue } = this.state;

        return (
            <div className={css.searchBox}>
                <h3 className={css.formTitle}>
                    Вибір параметра для пошуку/фільтрації:
                </h3>
                <input
                    className={css.inputSearch}
                    value={inputSearchValue}
                    onChange={this.inputHandleChange}
                />
            </div>

        )
    }
}