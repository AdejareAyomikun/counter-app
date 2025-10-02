import useCounterStore from "../stores/useCounterStore";

function Counter() {
  const { count, increment, decrement } = useCounterStore();
  return (
    <div>
      <span>Count is: {count}</span>
      <div>
        <button onClick={increment}>Increment</button>
        <button className="px-4 py-2 bg-red-500 text-white rounded-md mr-2" onClick={decrement}>Decrement</button>
      </div>
    </div>
  );
}

export default Counter;
