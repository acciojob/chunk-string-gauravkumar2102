function stringChop(str, size) {
  // your code here
	let result=[];
	if(str==null) {
		// console.log(result);
		return result;
	}
	 let i=0;
	let j=size;

	while(str.length>0){

		  let subStr=str.substring(i,j);
		  result.push(subStr);
		  str=str.substring(j,str.length);
		
	}

	return result;
}

// Do not change the code below
// const str = prompt("Enter String.");
// const size = prompt("Enter Chunk Size.");
// alert(stringChop(str, size));
