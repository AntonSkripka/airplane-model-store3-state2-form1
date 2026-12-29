import { Component } from 'react';
import debounce from "lodash.debounce"; //! 2.Імпорт:
import Section from '@/components/Section/Section.jsx';
import PlanesList from "@/components/PlanesList/PlanesList"
import { Filter } from '../Filter/Filter';
import { Sorter } from '../Sorter/Sorter';
import { ScaleSelection } from '../ScaleSelection/ScaleSelection';

import { arrOfModels } from '@/utils';
// import planes from '@/json/planes.json';
// import helicopters from '@/json/helicopters.json';
import aircrafts from "@/json/aircrafts.json";
import { fi } from 'date-fns/locale';
//! Приклад початкового сортування на ім'я (за полем name.brief)
aircrafts.sort((a, b) => a.name.brief.localeCompare(b.name.brief))
    //! Сортування, в якому моделі, яких немає в наявності знаходяться в кінці списку
    .sort((a, b) => {
        const aHasKey = a.model.actualImages !== undefined;
        const bHasKey = b.model.actualImages !== undefined;

        if (aHasKey === bHasKey) return 0;
        return aHasKey ? -1 : 1;
    });

// import css from "./AppFiltration.module.css";

//! Компонент-клас
export class App extends Component {
    state = {
        aircraftsArray: aircrafts,
        box: JSON.parse(localStorage.getItem("selectedBox")) || [],
        title: "Магазин літальних апаратів",
        // isPlanesOn: false,
        // isHelicoptersOn: false,
        // isAllOn: false,
        backgroundColor: "green",
        activeButton: "all",
        sortedAircraftsArray: aircrafts,
        isArraySorted: [0, 0],
        clearInputCounter: 0,
        isScaleSorted: false
    };

    //! 2.localStorage - Створення запису в localStorage під час першого запуску якщо його немає
    componentDidMount() {
        const saved = localStorage.getItem("selectedBox");
        if (!saved) {
            localStorage.setItem("selectedBox", JSON.stringify([]));
        }
        this.setState({ sortedAircraftsArray: this.state.aircraftsArray });
    };

    //! 3.localStorage - Оновлення(синхронізація) localStorage при кожній зміні selectedButtonsIdx
    componentDidUpdate(prevProps, prevState) {
        if (prevState.box !== this.state.box) {
            localStorage.setItem(
                "selectedBox",
                JSON.stringify(this.state.box)
            );
        }
        if (prevState.aircraftsArray != this.state.aircraftsArray) {
            this.setState({ sortedAircraftsArray: this.state.aircraftsArray });
        }
    };

    componentWillUnmount() {
        this.debounceSortAircraftInput.cancel();
    };

    setAll = () => {
        console.log("Кнопка All")
        this.setState((prevState) => ({
            aircraftsArray: aircrafts,
            title: "Магазин літальних апаратів",
            backgroundColor: "green",
            activeButton: "all",
            clearInputCounter: prevState.clearInputCounter + 1
        }));
    }
    setPlanes = () => {
        console.log("Кнопка Planes")
        this.setState((prevState) => ({
            aircraftsArray: aircrafts.filter(item => item.aircraftType === "plane"),
            title: "Магазин літаків",
            backgroundColor: "yellow",
            activeButton: "planes",
            clearInputCounter: prevState.clearInputCounter + 1
        }));
    }
    setBiplanes = () => {
        console.log("Кнопка biplanes")
        this.setState((prevState) => ({
            aircraftsArray: aircrafts.filter(item => item.aircraftType === "biplane"),
            title: "Магазин біпланів",
            backgroundColor: "pink",
            activeButton: "biplanes",
            clearInputCounter: prevState.clearInputCounter + 1
        }));
    }

    setHelicopters = () => {
        console.log("Кнопка helicopters")
        this.setState((prevState) => ({
            aircraftsArray: aircrafts.filter(item => item.aircraftType === "helicopter"),
            title: "Магазин гелікоптерів",
            backgroundColor: "lightblue",
            activeButton: "helicopters",
            clearInputCounter: prevState.clearInputCounter + 1
        }));
    }

    setBox = () => {
        console.log("Кнопка box")
        this.setState((prevState) => ({
            aircraftsArray: aircrafts.filter(item => this.state.box.includes(item.id)),
            title: "Кошик",
            backgroundColor: "orange",
            activeButton: "box",
            clearInputCounter: prevState.clearInputCounter + 1
        }));
    }

    setIdBox = (id, box) => {
        console.log(id, box);

        if (box.includes(id)) {
            this.setState(
                {
                    box: box.filter(n => n !== id).sort((a, b) => a.localeCompare(b))
                },
                this.checkCardPage
            );
            return;
        }

        this.setState(
            (prevState) => ({
                box: [...prevState.box, id].sort((a, b) => a.localeCompare(b))
            }),
            this.checkCardPage
        );
    };

    checkCardPage = () => {
        if (this.state.title === "Кошик") {
            this.setState({
                aircraftsArray: aircrafts.filter(item => this.state.box.includes(item.id))
            });
        }
    };

    findOwner = (obj, target) => {
        if (!obj || typeof obj !== "object") return null;
        if (Object.hasOwn(obj, target)) return obj;

        for (const value of Object.values(obj)) {
            const owner = this.findOwner(value, target);
            if (owner) return owner;
        }

        return null;
    }

    needToHighlight;

    inputSortForDebounce = (prevState, radioButtonValue, inputSearchValue) => {
        if (prevState.radioButtonValue !== radioButtonValue) {
            this.setState((prevState) => ({
                sortedAircraftsArray: this.state.aircraftsArray,
                clearInputCounter: prevState.clearInputCounter + 1
            }),
                () => {
                    // if (!this.state.sortedAircraftsArray.length) {
                    //     this.setState({isArrayEmpty: true});
                    // } else {
                    //     this.setState({isArrayEmpty: false});
                    // }
                    if (inputSearchValue != "") { this.setState((prev) => ({ isArraySorted: prev.isArraySorted[0] = 1 })); }
                    else { this.setState((prev) => ({ isArraySorted: prev.isArraySorted[0] = 0 })); }
                })
        } else {
            this.setState((prevState) => ({
                sortedAircraftsArray: this.state.aircraftsArray.filter(item => {
                    const owner = this.findOwner(item, radioButtonValue);
                    console.log(owner);
                    const fieldValue = owner?.[radioButtonValue];
                    if (typeof fieldValue === "object") {
                        console.log(fieldValue);
                        return (
                            fieldValue.join().toLowerCase().includes(inputSearchValue.toLowerCase())
                        )
                    }
                    if (radioButtonValue === "nickname") {
                        this.needToHighlight = inputSearchValue;
                        return (
                            fieldValue.toLowerCase().includes(inputSearchValue.toLowerCase())
                        )
                    } else {
                        this.needToHighlight = undefined;
                    }

                    console.log(fieldValue);
                    return (
                        fieldValue.toString().toLowerCase().startsWith(inputSearchValue.toLowerCase())
                    )
                    // clearInputCounter: prevState.clearInputCounter + 1
                })
            }),
                () => {
                    // if (!this.state.sortedAircraftsArray.length) {
                    //     this.setState({isArrayEmpty: true});
                    // } else {
                    //     this.setState({isArrayEmpty: false});
                    // }
                    if (inputSearchValue != "") { this.setState((prev) => ({ isArraySorted: prev.isArraySorted[0] = 1 })); }
                    else { this.setState((prev) => ({ isArraySorted: prev.isArraySorted[0] = 0 })); }
                })
        }
    }

    debounceSortAircraftInput =
        debounce((prevState, radioButtonValue, inputSearchValue) => {
            console.log("⏰debounce_text", prevState, radioButtonValue, inputSearchValue);
            this.inputSortForDebounce(prevState, radioButtonValue, inputSearchValue);
        }, 500);

    sortAircraftsInput = (prevState, { radioButtonValue, inputSearchValue } = values) => {
        console.log(radioButtonValue, inputSearchValue);
        // const owner = this.findOwner(this.state.aircraftsArray, radioButtonValue);
        // if (owner) {
        this.debounceSortAircraftInput(prevState, radioButtonValue, inputSearchValue)

        return 0;
        // }
    }

    checkIfPageIsBox = () => {
        if (this.state.isArraySorted) {
            return "Нічого не знайдено";
        } else {
            return "Додайте товар до кошику";
        }
    }

    appHandleChangeScale = (value) => {
        console.log(value);
        if (value === "all") {
            this.setState((prev) => ({sortedAircraftsArray: this.state.aircraftsArray, isScaleSorted: false, isArraySorted: prev.isArraySorted[1] = 0}, () => console.log(this.state.sortedAircraftsArray))); 
            return;
        }
        value = Number(value);
        if (!(typeof value === 'number' && Number.isFinite(value))) return;

        if (this.state.isScaleSorted) {
            this.setState({sortedAircraftsArray: this.state.aircraftsArray, isScaleSorted: false}, () => console.log(this.state.sortedAircraftsArray)); 
        }
        this.setState((prevState) => {
                return { sortedAircraftsArray: prevState.sortedAircraftsArray.filter(item => item.model.scale.includes(value)), isScaleSorted: true, isArraySorted: prevState.isArraySorted[1] = 0 }
        }, () => {
            console.log(this.state.sortedAircraftsArray)
        });
        
    }

    render() {
        const {
            sortedAircraftsArray,
            title,
            // isPlanesOn, 
            // isHelicoptersOn, 
            // isAllOn, 
            backgroundColor,
            activeButton,
            box,
            clearInputCounter
        } = this.state;
        const numOfAircrafts = sortedAircraftsArray.length;
        let numOfModels = arrOfModels(sortedAircraftsArray);
        const isEmptyBox = activeButton === "box" && box.length === 0;
        console.log("-------------------- props & state --------------------");
        console.log("🔢aircrafts:", aircrafts);
        console.log("🔢background:", backgroundColor);
        console.log("🔢title:", title);
        console.log("Масив айді обраних елементів:", box);
        console.log(clearInputCounter);
        console.log("-------------------------------------------------------");

        return (
            <>

                {title === "Кошик" ? null : <ScaleSelection
                    onAppHandleChangeScale={this.appHandleChangeScale}
                />}

                <Filter
                    activeButton={activeButton}
                    boxLength={box.length}
                    onSetAll={this.setAll}
                    onSetPlanes={this.setPlanes}
                    onSetHelicopters={this.setHelicopters}
                    onSetBiplanes={this.setBiplanes}
                    onSetBox={this.setBox}
                />

                {/* //! Літаки
                <Section
                    isOn={isPlanesOn}
                    title="Магазин моделей літаків"
                    color={backgroundColor}
                >
                    <PlanesList items={planes} />
                </Section>

                {/* //! Вертольоти 
                <Section
                    isOn={isHelicoptersOn}
                    title="Магазин моделей вертольотів"
                    color={backgroundColor}
                >
                    <PlanesList items={aircrafts} />
                </Section> */}

                <Sorter
                    inputValue={this.sortAircraftsInput}
                    isNotRender={isEmptyBox}
                    clearTrigger={clearInputCounter}
                />

                {/* //! Всі */}
                {!isEmptyBox ? (
                    <Section
                        // isOn={isAllOn}
                        title={title}
                        color={backgroundColor}
                        numOfAircrafts={numOfAircrafts} // Кількість ЛА в магазині
                        numOfModels={numOfModels} // Кількість моделей в магазині
                    >
                        {numOfAircrafts ? <PlanesList needToHighlight={this.needToHighlight} items={sortedAircraftsArray} box={box} setIdBox={this.setIdBox} /> : this.checkIfPageIsBox()}
                    </Section>
                ) : this.checkIfPageIsBox()}
            </>
        )
    }
}