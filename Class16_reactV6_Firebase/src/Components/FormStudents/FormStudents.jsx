import { useEffect, useState } from 'react'
import { doc, getDoc, setDoc, collection, addDoc } from "firebase/firestore";
import "./FormStudents.css"
import { db } from '../../Firebase/config.js';
import ProgressCircule from "../ProgressCircule/ProgressCircule.jsx"


const FormStudents = () => {

    const [student, setStudent] = useState(null);


    const handleSave=(e)=>{
        e.preventDefault();
        const setData=async()=>{
            // const docRef = await addDoc(collection(db, "Estudiante"), {
            // nombres: "Juan",
            // apellidos: "Perez",
            // edad: 18,
            // sexo:true,
            // });
            // console.log("Document written with ID: ", docRef.id);        
            await setDoc(doc(db, "Estudiante", "new-city-id2"), {
                nombres: "Juan",
                apellidos: "Carreño",
                edad: 18,
                sexo:true,
            });
        }
        setData();
    }

    useEffect(() => {
        const getData = async () => {
            const docRef = doc(db, "Estudiante", "W3Nt1KUFOmXZ2ctR7ZPJ");
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                setStudent(docSnap.data());
                console.log("datos de la BD:", docSnap.data());
            } else {
                // docSnap.data() will be undefined in this case
                console.log("No such document!");
            }
        };
        getData();
    }, [])

    return (
        <>
            <div id='formStudent'>
                <h2>DATOS DEL ESTUDIANTE</h2>
                {
                    student!=null?
                    <>
                        <p>Apellido(s):{student.nombres}</p>
                        <p>Edad: {student.apellidos}</p>
                        <p>Sexo: {student.sexo?"Masculino":"Femenino"}</p>
                        <p>Nombre(s): {student.edad}</p>
                    </>
                    :<ProgressCircule/>
                }            
            </div>
            <div>
                <form action="">
                    <input type="text" placeholder='Nombres' id='nombres' />
                    <input type="text" placeholder='Apellidos' id='apellidos' />
                    <input type="text" placeholder='Sexo' id='sexo' />
                    <input type="text" placeholder='Edad' id='edad' />
                    <button onClick={handleSave}>CREAR</button>
                    {/* <button onClick={handSave} type="submit">ENVIAR<button/> */}
                    
                </form>
            </div>
        </>

    )
}

export default FormStudents