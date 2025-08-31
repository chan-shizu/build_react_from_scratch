// ---- Library --- //
const React = {
    createElement: (...args) => {
        console.log(args);
    },
};
// ---- Application ---
const App = (<div draggable>
    <h2>Hello React!</h2>
    <p>I am a pargraph23</p>
    <input type="text"/>
  </div>);
export {};
//# sourceMappingURL=app.jsx.map