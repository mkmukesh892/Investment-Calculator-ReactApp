import investmentCalculatorImage from '../assets/investment-calculator-logo.png';
export default function Header () {
    console.log('Header Component Render...');
    return (
        <header id="header">
            <img src={investmentCalculatorImage} alt="investment calculator"></img>
            <h1>Investment Calculator</h1>
        </header>
    );
}
