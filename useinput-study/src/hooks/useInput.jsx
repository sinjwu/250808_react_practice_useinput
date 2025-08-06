import { useState } from "react";

const useInput = (initialValue = "") => {
  const [value, setValue] = useState(initialValue);
  const onChange = (e) => setValue(e.target.value);
  const reset = () => setValue("");
  return { value, onChange, reset }; // [배열 - 순서가 있음], {객체 - 순서가 없고 키로 값 접근}
};
export default useInput;
