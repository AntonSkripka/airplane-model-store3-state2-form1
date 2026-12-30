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
        isScaleSorted: false,
        sortedScaleArray: aircrafts,
        searchRadio: "",
        searchQuery: ""
    };

    //! 2.localStorage - Створення запису в localStorage під час першого запуску якщо його немає
    componentDidMount() {
        const saved = localStorage.getItem("selectedBox");
        if (!saved) {
            localStorage.setItem("selectedBox", JSON.stringify([]));
        }
        this.setState({
            aircraftsArray: this.state.sortedScaleArray
        }, () => this.setState({ sortedAircraftsArray: this.state.aircraftsArray }));
    };

    //! 3.localStorage - Оновлення(синхронізація) localStorage при кожній зміні selectedButtonsIdx
    componentDidUpdate(prevProps, prevState) {
        if (prevState.box !== this.state.box) {
            localStorage.setItem(
                "selectedBox",
                JSON.stringify(this.state.box)
            );
        }
    };

    componentWillUnmount() {
        this.debounceSortAircraftInput.cancel();
    };

    setAll = () => {
        console.log("Кнопка All")
        this.setState((prevState) => ({
            aircraftsArray: this.state.sortedScaleArray,
            title: "Магазин літальних апаратів",
            backgroundColor: "green",
            activeButton: "all",
            clearInputCounter: prevState.clearInputCounter + 1
        }));
    }
    setPlanes = () => {
        console.log("Кнопка Planes")
        this.setState((prevState) => ({
            aircraftsArray: this.state.sortedScaleArray.filter(item => item.aircraftType === "plane"),
            title: "Магазин літаків",
            backgroundColor: "yellow",
            activeButton: "planes",
            clearInputCounter: prevState.clearInputCounter + 1
        }));
    }
    setBiplanes = () => {
        console.log("Кнопка biplanes")
        this.setState((prevState) => ({
            aircraftsArray: this.state.sortedScaleArray.filter(item => item.aircraftType === "biplane"),
            title: "Магазин біпланів",
            backgroundColor: "pink",
            activeButton: "biplanes",
            clearInputCounter: prevState.clearInputCounter + 1
        }));
    }

    setHelicopters = () => {
        console.log("Кнопка helicopters")
        this.setState((prevState) => ({
            aircraftsArray: this.state.sortedScaleArray.filter(item => item.aircraftType === "helicopter"),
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

    inputSortForDebounce = (radioButtonValue, inputSearchValue) => {
        const trimmed = (inputSearchValue || "").trim();
        this.setState((prev) => ({
            searchRadio: radioButtonValue,
            searchQuery: inputSearchValue,
            clearInputCounter:
                prev.searchRadio && prev.searchRadio !== radioButtonValue
                    ? prev.clearInputCounter + 1
                    : prev.clearInputCounter,
            isArraySorted: prev.isArraySorted.map((item, idx) =>
                idx === 0 ? (trimmed ? 1 : 0) : item
            ),
        }));
    };

    debounceSortAircraftInput = debounce((radioButtonValue, inputSearchValue) => {
        this.inputSortForDebounce(radioButtonValue, inputSearchValue);
    }, 500);

    sortAircraftsInput = (_prevState, { radioButtonValue, inputSearchValue } = {}) => {
        this.debounceSortAircraftInput(radioButtonValue, inputSearchValue);
        return 0;
    };

    checkIfPageIsBox = () => {
        if (this.state.isArraySorted.reduce((acc, item) => acc + item, 0) > 0) {
            return "Нічого не знайдено";
        } else {
            return "Додайте товар до кошику";
        }
    }

    appHandleChangeScale = (value) => {
        if (value === "all") {
            this.setState((prev) => ({
                selectedScale: "all",
                sortedScaleArray: aircrafts,
                isScaleSorted: false,
                isArraySorted: prev.isArraySorted.map((item, index) => (index === 1 ? 0 : item)),
            }));
            return;
        }

        const numericScale = Number(value);
        if (!Number.isFinite(numericScale)) return;

        const filteredByScale = aircrafts.filter((item) => {
            const scale = item.model?.scale;
            if (Array.isArray(scale)) return scale.includes(numericScale);
            if (typeof scale === "string") return scale.includes(String(value));
            return scale === numericScale;
        });

        this.setState((prev) => ({
            selectedScale: numericScale,
            sortedScaleArray: filteredByScale,
            isScaleSorted: true,
            isArraySorted: prev.isArraySorted.map((item, index) => (index === 1 ? 1 : item)),
        }));
    };

    render() {
        const {
            sortedAircraftsArray,
            aircraftsArray,
            sortedScaleArray,
            title,
            // isPlanesOn, 
            // isHelicoptersOn, 
            // isAllOn, 
            backgroundColor,
            activeButton,
            box,
            clearInputCounter
        } = this.state;
        const isEmptyBox = activeButton === "box" && box.length === 0;

        const baseList =
            activeButton === "box"
                ? aircrafts.filter((item) => box.includes(item.id))
                : aircrafts;

        const byType =
            activeButton === "all" || activeButton === "box"
                ? baseList
                : baseList.filter((item) => {
                    const typeMap = {
                        planes: "plane",
                        biplanes: "biplane",
                        helicopters: "helicopter",
                    };
                    return item.aircraftType === typeMap[activeButton];
                });

        const byScale =
            activeButton === "box" || !this.state.isScaleSorted
                ? byType
                : byType.filter((item) => {
                    const scale = item.model?.scale;
                    const target = Number(this.state.selectedScale);
                    if (Array.isArray(scale)) return scale.includes(target);
                    if (typeof scale === "string") return scale.includes(String(this.state.selectedScale));
                    return scale === target;
                });

        const query = (this.state.searchQuery || "").trim().toLowerCase();
        const radio = this.state.searchRadio;

        const renderArray = !query
            ? byScale
            : byScale.filter((item) => {
                const owner = radio ? this.findOwner(item, radio) : null;
                const fieldValue = radio ? owner?.[radio] : null;
                if (fieldValue == null) return false;

                if (Array.isArray(fieldValue)) {
                    return fieldValue.join(",").toLowerCase().includes(query);
                }
                if (typeof fieldValue === "object") {
                    return JSON.stringify(fieldValue).toLowerCase().includes(query);
                }
                if (radio === "nickname") {
                    return String(fieldValue).toLowerCase().includes(query);
                }
                return String(fieldValue).toLowerCase().startsWith(query);
            });

        this.needToHighlight = radio === "nickname" && query ? this.state.searchQuery : undefined;

        const numOfAircrafts = renderArray.length;
        const numOfModels = arrOfModels(renderArray);

        console.log("-------------------- props & state --------------------");
        console.log("🔢aircrafts:", aircrafts);
        console.log("🔢background:", backgroundColor);
        console.log("🔢title:", title);
        console.log("Масив айді обраних елементів:", box);
        console.log(clearInputCounter);
        console.log(aircraftsArray);
        console.log(sortedScaleArray);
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
                        {numOfAircrafts ? <PlanesList needToHighlight={this.needToHighlight} items={renderArray} box={box} setIdBox={this.setIdBox} /> : this.checkIfPageIsBox()}
                    </Section>
                ) : this.checkIfPageIsBox()}
            </>
        )
    }
}