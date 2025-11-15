
import React, { useReducer } from 'react';
import Button from './components/Button';
import Display from './components/Display';

interface CalculatorState {
  currentOperand: string;
  previousOperand: string | null;
  operation: string | null;
  overwrite: boolean;
}

const initialState: CalculatorState = {
  currentOperand: "0",
  previousOperand: null,
  operation: null,
  overwrite: false,
};

export const ACTIONS = {
  ADD_DIGIT: 'add-digit',
  CHOOSE_OPERATION: 'choose-operation',
  CLEAR: 'clear',
  DELETE_DIGIT: 'delete-digit',
  EVALUATE: 'evaluate',
};

type Action =
  | { type: typeof ACTIONS.ADD_DIGIT; payload: { digit: string } }
  | { type: typeof ACTIONS.CHOOSE_OPERATION; payload: { operation: string } }
  | { type: typeof ACTIONS.CLEAR }
  | { type: typeof ACTIONS.DELETE_DIGIT }
  | { type: typeof ACTIONS.EVALUATE };

function evaluate({ currentOperand, previousOperand, operation }: CalculatorState): string {
  const prev = parseFloat(previousOperand || '0');
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return "";

  let computation = 0;
  switch (operation) {
    case "+":
      computation = prev + current;
      break;
    case "-":
      computation = prev - current;
      break;
    case "*":
      computation = prev * current;
      break;
    case "÷":
      if (current === 0) return "Error";
      computation = prev / current;
      break;
  }
  return computation.toString();
}

// Fix: Changed reducer signature to accept the whole action object.
// This avoids a destructuring error since `payload` doesn't exist on all action types.
function reducer(state: CalculatorState, action: Action): CalculatorState {
  switch (action.type) {
    case ACTIONS.ADD_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          currentOperand: action.payload.digit,
          overwrite: false,
        };
      }
      if (action.payload.digit === "0" && state.currentOperand === "0") return state;
      if (action.payload.digit === "." && state.currentOperand.includes(".")) return state;
      if (state.currentOperand === "0" && action.payload.digit !== ".") {
          return {...state, currentOperand: action.payload.digit}
      }

      return {
        ...state,
        currentOperand: `${state.currentOperand}${action.payload.digit}`,
      };

    case ACTIONS.CHOOSE_OPERATION:
      if (state.currentOperand === "0" && state.previousOperand === null) {
        return state;
      }
      
      if (state.previousOperand == null) {
        return {
          ...state,
          operation: action.payload.operation,
          previousOperand: state.currentOperand,
          currentOperand: "0",
        };
      }

      if (state.currentOperand === "0") {
        return {
          ...state,
          operation: action.payload.operation,
        }
      }

      const result = evaluate(state);
      return {
          ...state,
          previousOperand: result,
          operation: action.payload.operation,
          currentOperand: "0",
      };

    case ACTIONS.CLEAR:
      return initialState;

    case ACTIONS.DELETE_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          currentOperand: "0",
          overwrite: false,
        };
      }
      if (state.currentOperand === "0" || state.currentOperand.length === 1) {
        return { ...state, currentOperand: "0" };
      }

      return {
        ...state,
        currentOperand: state.currentOperand.slice(0, -1),
      };

    case ACTIONS.EVALUATE:
      if (state.operation == null || state.currentOperand === "0" || state.previousOperand == null) {
        return state;
      }

      const evalResult = evaluate(state);
      return {
        ...state,
        overwrite: true,
        previousOperand: null,
        operation: null,
        currentOperand: evalResult,
      };

    default:
      return state;
  }
}

const INTEGER_FORMATTER = new Intl.NumberFormat("en-us", {
  maximumFractionDigits: 0,
});

function formatOperand(operand: string | null) {
  if (operand == null) return "";
  if(operand === "Error") return "Error";
  const [integer, decimal] = operand.split(".");
  if (decimal == null) return INTEGER_FORMATTER.format(parseInt(integer, 10));
  return `${INTEGER_FORMATTER.format(parseInt(integer, 10))}.${decimal}`;
}

function App() {
  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center p-4 font-mono">
      <div className="mx-auto w-full max-w-sm bg-black rounded-3xl shadow-2xl shadow-gray-800/50 p-6 space-y-4">
        <Display 
            previousOperand={formatOperand(previousOperand)}
            operation={operation}
            currentOperand={formatOperand(currentOperand)}
        />
        <div className="grid grid-cols-4 gap-4">
          <Button
            label="AC"
            onClick={() => dispatch({ type: ACTIONS.CLEAR })}
            className="col-span-2 bg-gray-400 hover:bg-gray-500 text-black"
          />
          <Button
            label="DEL"
            onClick={() => dispatch({ type: ACTIONS.DELETE_DIGIT })}
            className="bg-gray-400 hover:bg-gray-500 text-black"
          />
          <Button
            label="÷"
            onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation: "÷" } })}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          />
          <Button label="7" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "7" } })} />
          <Button label="8" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "8" } })} />
          <Button label="9" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "9" } })} />
          <Button
            label="*"
            onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation: "*" } })}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          />
          <Button label="4" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "4" } })} />
          <Button label="5" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "5" } })} />
          <Button label="6" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "6" } })} />
          <Button
            label="-"
            onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation: "-" } })}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          />
          <Button label="1" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "1" } })} />
          <Button label="2" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "2" } })} />
          <Button label="3" onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "3" } })} />
          <Button
            label="+"
            onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation: "+" } })}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          />
          <Button
            label="0"
            onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "0" } })}
            className="col-span-2"
          />
          <Button label="." onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit: "." } })} />
          <Button
            label="="
            onClick={() => dispatch({ type: ACTIONS.EVALUATE })}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          />
        </div>
      </div>
    </div>
  );
}

export default App;