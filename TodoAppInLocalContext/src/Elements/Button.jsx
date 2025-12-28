export let Button = ({ text, variation, onClick }) => {
  
  let color = "";

  if (variation === "add") {
    color = "bg-green-600 hover:bg-green-700 text-white";
  } 
  else if (variation === "update") {
    color = "bg-yellow-400 hover:bg-yellow-500 text-black";
  } 
  else if (variation === "delete") {
    color = "bg-red-600 hover:bg-red-700 text-white";
  } 
  else {
    color = "bg-gray-500 text-white";
  }

  return (
    <button variation={variation} onClick={onClick} className={`${color} px-4 py-2 rounded-md font-medium transition-colors duration-200`}>
      {text}
    </button>
  );};