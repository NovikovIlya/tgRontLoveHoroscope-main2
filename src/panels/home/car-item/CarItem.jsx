import styles from './../Home.module.css';

import headerImage from '../../../assets/images/horoscope-header.png';
import ariesImage from '../../../assets/images/zodiac/aries.png';
import taurusImage from '../../../assets/images/zodiac/taurus.png';
import geminiImage from '../../../assets/images/zodiac/gemini.png';
import cancerImage from '../../../assets/images/zodiac/cancer.png';
import leoImage from '../../../assets/images/zodiac/leo.png';
import virgoImage from '../../../assets/images/zodiac/virgo.png';
import libraImage from '../../../assets/images/zodiac/libra.gif';
import scorpioImage from '../../../assets/images/zodiac/scorpio.gif';
import sagittariusImage from '../../../assets/images/zodiac/sagittarius.png';
import capricornImage from '../../../assets/images/zodiac/capricorn.png';
import aquariusImage from '../../../assets/images/zodiac/aquarius.png';
import piscesImage from '../../../assets/images/zodiac/pisces.png';

const zodiacImages = {
    Овен: ariesImage,
    Телец: taurusImage,
    Близнецы: geminiImage,
    Рак: cancerImage,
    Лев: leoImage,
    Дева: virgoImage,
    Весы: libraImage,
    Скорпион: scorpioImage,
    Стрелец: sagittariusImage,
    Козерог: capricornImage,
    Водолей: aquariusImage,
    Рыбы: piscesImage,
};

function CarItem({car}){
 
    console.log(car)
    return(
        <div className={styles.item}>
            {/* <Link className='linka' to='/'> ← Назад</Link> */}
            {/* <div className={styles.image} style={{backgroundImage:`url(${car.image})`}}></div> */}
            <div className={styles.info}>
            <img className='imageHead' src={headerImage} alt="" aria-hidden="true" />
            <h1 className='highText'>{car.dataName}</h1>
            <div>
                <img
                    className='imageZodiac'
                    src={zodiacImages[car.dataName] || ''}
                    alt={car.dataName ? `Знак зодиака ${car.dataName}` : ''}
                />
            </div>
            {/* {/person/ig.test(window.location.href)? <img className='images' src="https://img.freepik.com/premium-vector/occult-esoteric-tarot-card-symbol-baphomet-skull_8071-24482.jpg" alt="Avatar" /> : '' } */}
            {/* <h2>Узнайте</h2> */}
            {/* {/person/ig.test(window.location.href)? '' : <Link to={`person/${car.id}`} className='btn'>Узнать больше</Link> } */}
            <p className='para'>{car.data}</p>
           
            </div>
            <div className='bottomImg'>
                <img className='imageHead imageHead__two' src={headerImage} alt="" aria-hidden="true" />
            </div>
        </div>
    )
}

export default CarItem;
