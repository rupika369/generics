function getFirstitem<T>(items:T[]):T {
    return items[0];
}
let firstname = getFirstitem<string>(["Alice", "Bob", "Charlie"]);
let firstnumber = getFirstitem<number>([1, 2, 3]);
console.log(firstname); 
console.log(firstnumber); 
//generics with interfaces
interface ApiResponse<T> {
    status:number;
    data:T;

}
let UserResponse:ApiResponse<string> = {
    status:200,
    data:"Success"
};
console.log(UserResponse);
//try catch
function divide(a:number,b:number):number{
    try{
        if(b===0){
            throw new Error("Division by zero is not allowed");
        }
        return a / b;
    } catch (error) {
        console.error("error found:",(error as error).message);
        return 0;
    }finally{
        console.log("Divide function finished");
    }
}
console.log(divide(10,2));
console.log(divide(10,0));
