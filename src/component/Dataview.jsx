import React, { useState } from 'react';

const Dataview = () => {
  const [flower] = useState([
    {itemname:"Flower"},
    { name: "marigold" },
    { name: "tulip" },
    { name: "morning glory" },
    { name: "pansy" },
    { name: "petunia" },
  ]);

  const [animal] = useState([
    {itemname:"Animal"},
    { name: "bear" },
    { name: "camel" },
    { name: "Donkey" },
    { name: "Rabbit" },
    { name: "Zebra" },
  ]);
    const [birds] = useState([
    {itemname:"Birds"},
    { name: "Parrot" },
    { name: "pigeon" },
    { name: "sparrow" },
    { name: "Eagle" },
    { name: "Owl" },
  ]);
  


  const [table, settable] = useState([]);

  const showdata = () => {
   
     
    // settable(flower)
    // settable(animal)
    // settable(birds)
    settable([...flower, ...animal,...birds]);
  };

  return (
    <div>
      <button onClick={() => settable(flower)}>Flower</button>
      <button onClick={() => settable(animal)}>Animal</button>
      <button onClick={() => settable(birds)}>Birds</button>
      <button onClick={showdata}>All</button>

      <table border={1}>
        <thead>
          <tr>
            <th>ITEM NAME</th>
            <th>NAME</th>
          </tr>
        </thead>
        <tbody>
          {table.map((item, index) => (
            <tr key={index}>
              <td>{item.itemname}</td>
              <td>{item.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dataview;

