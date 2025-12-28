export let Input = ({ placeholder, value, onChange, type = "text" }) => {
  return (
    <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm 
                   placeholder-gray-400 focus:outline-none focus:ring-2 
                   focus:ring-blue-500 focus:border-blue-500 transition-all"
      />
    
  );};