import useInput from "../hooks/useInput";

const InputForm = () => {
  const name = useInput("");
  const password = useInput("");
  return (
    <form>
      <div className="flex items-center gap-4">
        <input
          type="text"
          value={name.value}
          onChange={name.onChange}
          placeholder="이름을 입력하세요"
        />
        <button onClick={name.reset}>초기화</button>
        <p>입력된 이름: {name.value}</p>
      </div>
      <div className="flex items-center gap-4">
        <input
          type="password"
          value={password.value}
          onChange={password.onChange}
          placeholder="패스워드를 입력하세요"
        />
        <button onClick={password.reset}>초기화</button>
        <p>입력된 패스워드: {password.value}</p>
      </div>
    </form>
  );
};
export default InputForm;
