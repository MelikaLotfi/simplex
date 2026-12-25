const addVariableBtns = document.querySelectorAll(".add-variable__btn, .add-variable_plus");
const objectiveElem = document.querySelector(".objective");

let variableCount = 2;
const maxVariables = 4;

function addVariable () {
    variableCount++;

    if (variableCount <= maxVariables) {
        const varsElem = document.querySelectorAll(".objective__var");
        const lastVariable = varsElem[varsElem.length - 1];
        lastVariable.insertAdjacentHTML("beforeend", " +");

        objectiveElem.insertAdjacentHTML(
            "beforeend",

             `
            <label class="objective__term">
                <input type="number" class="objective__input input" step="any" value="">
                <span class="objective__var">X <sub>${variableCount}</sub></span>
            </label>
             `

        )

        const rowsElem = document.querySelectorAll(".constraint-div");

        rowsElem.forEach(function(row) {
            const vars = row.querySelectorAll(".constraint-row__var");
            vars[vars.length - 1].insertAdjacentHTML("beforeend", " +");

            const signElem = row.querySelector(".constraint-row__sign");
            signElem.insertAdjacentHTML(
                "beforebegin", 

                `
                <label class="constraint-row__term">
                    <input type="number" class="constraint-row__input input" step="any" value="">
                     <span class="constraint-row__var">X <sub>${variableCount}</sub></span>
                </label>
                `
            )
        })
    }
}

addVariableBtns.forEach(function(btn) {
    btn.addEventListener("click", addVariable);
})