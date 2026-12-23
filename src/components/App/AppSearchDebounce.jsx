import { Component } from "react";
import debounce from "lodash.debounce"; //! 2.Імпорт:
import cards from "@/json/cards_10-10.json";
import css from "./AppSearchDebounce.module.css";

export class AppSearchDebounce extends Component {
    state = {
        inputValue: "",
        filteredElements: cards
    }

    componentWillUnmount() {
        this.debouncedSearch.cancel();
    };


    handleChange = (e) => {
        const text = e.target.value;
        this.setState({
            inputValue: text,
            // filteredElements: cards.filter((item) => item.title.toLowerCase().includes(text.toLowerCase()))
        });
        this.debouncedSearch(text);
    }

    performSearch = textInput => {
        // вся логіка фільтрації
        this.setState({
            filteredElements: cards.filter((item) => item.title.toLowerCase().includes(textInput.toLowerCase()))
        })
    }

    debouncedSearch = debounce((text) => {
        console.log("⏰debounce_text", text);
        this.performSearch(text);
    }, 500);



    render() {
        const {
            inputValue,
            filteredElements
        } = this.state

        console.log("----------------------------------------------");
        console.log("🔡Значення input:", inputValue);
        console.log("Ⓜ️Масив відфільтрованих елементів:", filteredElements);
        console.log("______________________________________________");

        return (
            <div>
                <input
                    className={css.inputSearch}
                    type="text"
                    value={inputValue}
                    onChange={this.handleChange}

                />
                <ul className={css.cards}>
                    {filteredElements.map(item =>
                        <li
                            className={css.card}
                            key={item.id}
                        >
                            <h3>{item.title}</h3>
                            <p>{item.body}</p>
                        </li>
                    )}
                </ul>

            </div>
        )
    }
}