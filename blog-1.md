# Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data?

every developer should avoid using **any** because when you assign **any** to a variable typescript will assume you know about the type of this variable and typescript won't check the type,your code will work like a plain javascript code,you dont using the typescripts super power.

## let's try to understand with the coding example:

    let myName = "Milton";
    myName = 0;     // typescript will throw an error because due to type infer typescript strictly set the type to string,Error:(Type 'number' is not assignable to type 'string'.)
    let myName: any = "Milton";
    myName = 0;     // but this time typescript won't throw any error because you explicitly set the type to any and typscript will avoid type checking, and you will get error during runtime if you do something mess.

    myName.split("");   //like this ts will allow you to use any js method and here i am using split method on number and ts didn't throw any error, i will get the error at runtime like pure js code

    //let's talk about unknow why we should use unknown instead of any

    let myName: unknown = "sdsds";
    myName = 0;
    //this time ts will not throw you any error but if you try to use any js method then ts will throw you error,now you definitly thinking that if i can't use js method then why should i use uknown ?
    // the answer is :
    // you can use js method but with type guard

    let myName: unknown = "sdsds";

    function mySplit(str: unknown, separator: string = "") {
        if (typeof str === "string") {
            return str.split(separator);
        }
        return null;
    }
    console.log(mySplit(myName));
