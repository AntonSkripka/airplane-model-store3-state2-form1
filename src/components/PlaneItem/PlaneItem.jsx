//! Бібліотека react-icons
import { FaMapMarkerAlt, FaUserAlt, FaCalendarAlt, FaClock } from 'react-icons/fa'; //! Приклад react-icons
import { AiOutlineFlag, AiOutlineInfoCircle, AiOutlineClockCircle, AiOutlineDollarCircle } from "react-icons/ai";
import { GiArmoredBoomerang, GiCeremonialMask, GiAirplaneDeparture, GiCommercialAirplane, GiCurlyMask } from "react-icons/gi";
import { CiBadgeDollar, CiGlobe, CiAirportSign1 } from "react-icons/ci";
import { TbClockHour4Filled } from "react-icons/tb";
import { FcTrademark } from "react-icons/fc";
//? nameBrief
//? nameFull - <FcTrademark /> - Повна назва
//? type - <GiArmoredBoomerang /> - бумеранг, <GiCommercialAirplane /> - літак- Тип
//? nickname - <GiCeremonialMask /> маска1, <GiCurlyMask /> маска2  - Прізвисько
//? countries - <AiOutlineFlag /> - прапор, <CiGlobe /> - глобус - Країна виробник
//? year - <AiOutlineClockCircle /> - годинник - Рік випуску
//? duration - <TbClockHour4Filled /> - годинник - Тривалість виробництва(в роках)
//? price - <CiBadgeDollar/> - $, <AiOutlineDollarCircle /> - $ - Ціна
//? description - <AiOutlineInfoCircle /> - info - Опис
//? <GiAirplaneDeparture /> - Рекламна модель
//? <CiAirportSign1 /> - Реальна модель
import { ActualImageModal } from '@/components/ActualImageModal/ActualImageModal';
import defaultImage from "./default.png" //! Дефолтне зображення
import templateOutOfStock from "./template-out-of-stock.jpg";
import { iconSize } from '@/constants/iconSize.js';
//! Реекспорт - декілька імпортів з однієї папки
// import { getManufacturingYears } from '@/utils/formatDateDuration';
// import { getManufacturingYears, getBgColorVanillaCSS, getBgColorCSSModule, getBgColorBuiltInStyles } from '@/utils';
// console.log(getBgColorVanillaCSS(1999))
// console.log(getBgColorCSSModule(1999))
// console.log(getBgColorBuiltInStyles(1999))
import { getManufacturingYears, getBackgroundCardTitleColor } from '@/utils';
// iconSize.md = 56;
import css from "./PlaneItem.module.css"; //! CSS-модулі
import {
    PlanesTitleStyled,
    TextFieldStyled,
    TextFieldValueStyled,
    ImageTitles,
    ActualImageBox,
    ActualImageStyled,
    ItemButtonStyled,
    IconStyled
} from "./PlaneItem.styled";
// //! Стилі для текстових полів
// const textField = {
//     fontSize: '18px',
//     fontWeight: 700,
// }

// //! Стилі для значень текстових полів
// const textFieldValue = {
//     fontWeight: 400,
//     fontStyle: "italic",
// }

// //! Стилі для заголовків зображень
// const imageTitles = {
//     textAlign: 'center',
//     color: 'blue'
// }


function onErrorImg(e) {
    e.target.onError = null;
    e.target.src = defaultImage;
}

const escapeRegExp = (str) => {
    return str.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );
};

const highlightTextProtection = (text, keyword) => {
    if (!keyword) return text;

    const escapedKeyword = escapeRegExp(keyword);

    const regex = new RegExp(
        `(${escapedKeyword})`,
        "gi"
    );

    return text
        .split(regex)
        .map((part, index) =>
            part.toLowerCase() === keyword.toLowerCase()
                ? (
                    <span
                        key={index}
                        className={css.highlight}
                    >
                        {part}
                    </span>
                )
                : part
        );
};

// function checkAvailability(realUrl) {
//     if (!realUrl) {
//         return 
//     }
// }

export default function PlaneItem({
    box,
    id,
    setIdBox,

    url = defaultImage,
    promotialUrl = defaultImage,
    realUrl = [templateOutOfStock],
    realFullUrl,

    title,
    fullTitle,
    nickname,

    year,
    countries,
    type,
    price,
    description,
    aircraftType,

    startM,
    endM,

    numOfModels,
    needToHighlight
}) {
    let isInCard = box.includes(id);
    return (
        <>
            {/* //! Приклад react-icons */}

            <h3
                // style={{
                //     marginBottom: 12,
                //     padding: "12px 16px",
                //     fontSize: 32,
                //     textAlign: 'center',
                //     borderRadius: 8,
                //     backgroundColor: "yellow",
                //     color: "blue",
                // }}
                className={css[getBackgroundCardTitleColor(aircraftType)]}
            >
                {`${title} ${numOfModels > 1 ? `- ${numOfModels} моделі` : ""}`}
            </h3>
            <img src={url} alt={fullTitle} onError={(e) => onErrorImg(e)} />
            <TextFieldStyled><FcTrademark size={iconSize.md} className={css.icon} />Повна назва: <TextFieldValueStyled>{fullTitle}</TextFieldValueStyled></TextFieldStyled>
            <TextFieldStyled><GiArmoredBoomerang size={iconSize.md} className={css.icon} />Тип: <TextFieldValueStyled><GiCommercialAirplane />{type}</TextFieldValueStyled></TextFieldStyled>
            <TextFieldStyled><GiCeremonialMask size={iconSize.md} className={css.icon} />Прізвисько: <TextFieldValueStyled>{needToHighlight ? highlightTextProtection(nickname, needToHighlight) : nickname}</TextFieldValueStyled></TextFieldStyled>
            <TextFieldStyled><AiOutlineFlag size={iconSize.md} className={css.icon} />Країна виробник: <TextFieldValueStyled>{countries.join(', ')}</TextFieldValueStyled></TextFieldStyled>
            <TextFieldStyled><AiOutlineClockCircle size={iconSize.md} className={css.icon} />Рік випуску: <TextFieldValueStyled>{year}</TextFieldValueStyled></TextFieldStyled>
            <TextFieldStyled><TbClockHour4Filled size={iconSize.md} className={css.icon} />Тривалість виробництва(в роках): <TextFieldValueStyled>{getManufacturingYears(startM, endM)}</TextFieldValueStyled></TextFieldStyled>
            <TextFieldStyled><TbClockHour4Filled size={iconSize.md} className={css.icon} />Актуальність: <TextFieldValueStyled>{(year >= 2000) ? "сучасний" : "минуле століття"}</TextFieldValueStyled></TextFieldStyled>
            <TextFieldStyled><CiBadgeDollar size={iconSize.md} className={css.icon} />Ціна: <TextFieldValueStyled>{price}</TextFieldValueStyled></TextFieldStyled>
            <TextFieldStyled><AiOutlineInfoCircle size={iconSize.md} className={css.icon} />Опис: <TextFieldValueStyled>{description}</TextFieldValueStyled></TextFieldStyled>
            <ImageTitles>
                <GiAirplaneDeparture
                    size={iconSize.md}
                />Рекламна модель:
            </ImageTitles>
            <img src={promotialUrl} alt={fullTitle} width="600" onError={(e) => onErrorImg(e)} />
            <ImageTitles>
                <CiAirportSign1
                // size={iconSize.md}
                />Реальна модель:
            </ImageTitles>
            {/* //? Блок зображень без модальних вікон */}
            {/* <div
                className={css.actualImageBox}
            >
                {realUrl.map((img, index) => {
                    return (
                        <img
                            key={index}
                            className={css.actualImage}
                            src={img}
                            alt={fullTitle}
                            width="300"
                            onError={(e) => onErrorImg(e)}
                        />)
                })}
            </div> */}
            {/* <br /> */}
            {/* //? Модальні вікна для блока зображень з Yet Another React Lightbox */}
            <ActualImageModal
                images={realUrl}
                fullImages={realFullUrl}
                briefName={fullTitle}
                error={onErrorImg}
                description={description}
            />
            <ItemButtonStyled
                className={realUrl.length !== 1 ? `${isInCard ? `${css.itemButton} ${css.inCart}` : `${css.itemButton}`}` : `${css.itemButton} ${css.buttonDisabled}`}
                type="button"
                onClick={() => setIdBox(id, box)}
            >
                {isInCard ? `❌ Видалити із кошика` : `✅ Додати до кошику`}
            </ItemButtonStyled>
        </>
    )
}