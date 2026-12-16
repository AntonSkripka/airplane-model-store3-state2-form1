import { Component } from "react";
import css from "./Sorter.module.css";

export class Sorter extends Component {
    //! Локальний state компонента
    state = {
        inputSearchValue: "",
    };

    componentDidUpdate(prevProps) {
        if (prevProps.clearTrigger !== this.props.clearTrigger) {
            this.setState({ inputSearchValue: "" });
        }
    }

    inputHandleChange = (e) => {
        this.setState({inputSearchValue: e.currentTarget.value}, () => this.props.inputValue(this.state.inputSearchValue));
    }

    // toClear = () => {
    //     console.log("Спрацювала очистка")
    //     this.setState((prev) => ({inputSearchValue: "", 
    //         isNeedToClear: !prev.isNeedToClear}));
    // }

    render() {
        const { 
            inputSearchValue,
         } = this.state;
        console.log(this.props.clearTrigger);
        if (this.props.isNotRender) return null;
        // if (isNeedToClear) this.toClear();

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