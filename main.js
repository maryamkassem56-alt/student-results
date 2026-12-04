</>JavaScript
Class Student{
    </>JavaScript
}
</>JavaScript
constructor(id,name,grades,attendance){
   this.id=id;
   this.name=name ;
   this.grades=grades;
   this.attendance=attendance;
}
</>JavaScript
calculate Average(){
    const total=this.grades.reduce((sum,grade)=>sum+grade,0);
    return total/this.grades.length;

}
</>JavaScript
get grade(average){average}{
    if(average>=90){
        return"A";
    } else if (average>=80){
        return"B";
    }else if(average>=70){
        return"c";
    }else if(average>=60){
        return"D";
    }else if(average>50){
        return"E";
    }else{
        return"f";
    }
}
</>JavaScript
get final result(average){
 if(average>=50&&this.attendance>=75){
  return"ناجح "; 
 }else{
  return"يحتاج مراجعه " 
 }   
}
</>JavaScript
const studentsList=[
</>JavaScript   
new Student(101,"96,[95,88,92],مريم"),
</>JavaScript 
new Student(102,"82,[42,48,45],"اسم الطالب الثاني),
new Student(103,"78,[72,65,70],"اسم الطالب الثالث),
new Student(104,"68,[46,44,39],"اسم الطالب الرابع), 
]

</>JavaScript
studentsList.forEach((student)=>{
</>JavaScript
const average=Student.calculateAverage();
cosole.log(student.name,average,student.getGrade(average),student.get final result(average));
});
