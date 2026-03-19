export function Input({reference,placeholder}:{reference?: any,placeholder:string}){
    return <div>
        <input type={"text"} ref={reference} className="px-4 py-2 border border-gray-200 rounded m-2" placeholder={placeholder}></input>
    </div>
}