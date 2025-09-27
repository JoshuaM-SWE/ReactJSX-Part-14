import React from 'react';

function Comp() {
    const [cars, setCars] = React.useState([]);
    const [carYear, setCarYear] = React.useState(new Date().getFullYear());
    const [carMake, setCarMake] = React.useState("");
    const [carModel, setCarModel] = React.useState("");

    function handleAddCar() {
        const newCar = {
            Year: carYear,
            Make: carMake,
            Model: carModel
        }
        setCars(c => [...c, newCar]);
        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");
    }
    function handleRemoveCar(index) {
        setCars(c => c.filter((_,i )=> i!==index));
    }
    function handleYearChange(event) {
        setCarYear(event.target.value);
    }
    function handleMakeChange(event) {
        setCarMake(event.target.value);
    }
    function handleModelChange(event) {
        setCarModel(event.target.value);
    }

    return (
        <div>
            <h2>List of Car Objects</h2>
            <ul>
                {cars.map((car, idx)=>
                <li key={idx} onClick={() =>handleRemoveCar(idx)}>
                {carYear}: {carMake}: {carModel}</li>
                    //a
                    //3456
            )}
            </ul>

            <input type={"Number"} value={carYear} onChange={handleYearChange}/> <br/>
            <input type={"Text"} value={carMake} onChange={handleMakeChange} placeholder={"Enter car make"}/> <br/>
            <input type={"Text"} value={carModel} onChange={handleModelChange} placeholder={"Enter car Model"}/> <br/>
            <button onClick={handleAddCar}>add car</button>


        </div>
    );
}

export default Comp;