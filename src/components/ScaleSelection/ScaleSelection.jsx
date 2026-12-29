import { Component } from 'react';
import css from './ScaleSelection.module.css';

export class ScaleSelection extends Component {
    state = {
        modelScale: "all"
    };

    handleModelScale = (event) => {
        const { name, value } = event.currentTarget;
        this.setState({
            [name]: value,
        });
        this.props.onAppHandleChangeScale(value);
    }

    render() {
        const { modelScale } = this.state;
        console.log("******************************************************");
        console.log("📕Масштаб моделі:", modelScale);
        console.log("******************************************************");

        return (
            <div className={css.scaleSelectionBox}>
                <h3 className={css.scaleSelectionTitle}>Оберіть масштаб моделі:</h3>
                <select
                    className={css.scaleSelectionSelect}
                    name="modelScale"
                    value={modelScale}
                    onChange={this.handleModelScale}
                >
                    <option className={css.scaleSelectionOption} value="all">Всі</option>
                    <option className={css.scaleSelectionOption} value="200">1:200</option>
                    <option className={css.scaleSelectionOption} value="144">1:144</option>
                    <option className={css.scaleSelectionOption} value="100">1:100</option>
                    <option className={css.scaleSelectionOption} value="72">1:72</option>
                    <option className={css.scaleSelectionOption} value="60">1:60</option>
                    <option className={css.scaleSelectionOption} value="48">1:48</option>
                    <option className={css.scaleSelectionOption} value="32">1:32</option>
                </select>
            </div>
        )

    }
}