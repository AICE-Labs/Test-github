import "./styles.css";
import {useState} from "react"

let id = 0;
const initialText = [
  { id: id++, task: "homework" },
  { id: id++, task: "laundry" },
  { id: id++, task: "excercise" },
];

export default function App() {
  const [text, setText] = useState(initialText);
  const [newText, setNewText] = useState("");

  return (
    <div>
      <h1>To do App</h1>
      <form>
        <input
          type="text"
          placeholder="add your task"
          value={newText}
          onChange={(e) => {
            setNewText(e.target.value);
          }}
        />

        <button
          onClick={(e) => {
            e.preventDefault();
            setText(text.concat({ id: id++, task: newText }));
            setNewText("");
          }}
        >
          Add
        </button>

        <p>Your list</p>
        <ul>
          {text.map((item) => {
            return <li key = {item.id}
              >{item.task}
                        <button   
                            onClick = {(e) => {
                                e.preventDefault();
                                setText(text.filter((aText) => {
                                  const sid = Object.keys(aText)[0]
                                  return(aText[sid] != item.id)})
                            )}}
                        >delete</button>
                </li>;
           })}
        </ul>
        
      </form>
    </div>
  );
}
