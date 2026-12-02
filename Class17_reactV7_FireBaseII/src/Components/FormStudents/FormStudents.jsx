import { useState, useEffect } from 'react'
import "./FormStudents.css"
import { doc, getDoc, collection, query, where, getDocs, setDoc } from "firebase/firestore";
import { db } from '../../Firebase/config.js';

const FormStudents = () => {

    const [data, setData] = useState(null)
    const [allData, setAllData] = useState([])

    useEffect(() => {
        const getData = async () => {
            const docRef = doc(db, "Estudiante", "W3Nt1KUFOmXZ2ctR7ZPJ");
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                console.log("Document data:", docSnap.data());
                setData(docSnap.data())
            } else {
                // docSnap.data() will be undefined in this case
                console.log("No such document!");
            }
        };
        getData();
    }, [])

    useEffect(() => {
        const getAllData = async () => {
            const q = query(collection(db, "Estudiante"), where("edad", ">=", 18));

            const querySnapshot = await getDocs(q);
            const allDataArray = [];
            querySnapshot.forEach((doc) => {
                // doc.data() is never undefined for query doc snapshots
                console.log(doc.id, " => ", doc.data());
                allDataArray.push({ id: doc.id, ...doc.data() });
            });
            setAllData(allDataArray);
        };
        getAllData();
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        const nombres = e.target.nombres.value
        const apellidos = e.target.apellidos.value
        const email = e.target.email.value
        const sexo = e.target.sexo.value
        const edad = e.target.edad.value
        const setDataToFirebase = async () => {
            await setDoc(doc(db, "Estudiante", "NuevoEstudiante01"), {
                nombres: nombres,
                apellidos: apellidos,
                email: email,
                sexo: sexo,
                edad: edad
            });
        }
        setDataToFirebase();
    }

    return (
        <div id='formStudents'>
            <h2>FORMULARIO DE ESTUDIANTES</h2>
            {
                data != null ?
                    <>
                        <p>{data.nombres} {data.apellidos}</p>
                        <p>{data.email}</p>
                        <p>{data.sexo}</p>
                        <p>{data.edad} años</p>
                    </>
                    :
                    <p>Cargando...</p>
            }
            <hr />
            <h2>LISTADO DE ESTUDIANTES</h2>
            {
                allData.length > 0 ?
                    allData.map((item) => (
                        <div key={item.id}>
                            <p>{item.nombres} {item.apellidos}</p>
                            <p>{item.email}</p>
                            <p>{item.sexo}</p>
                            <p>{item.edad} años</p>
                            <hr />
                        </div>
                    ))
                    :
                    <p>No hay estudiantes mayores de 18 años.</p>
            }
            <h2>NUEVO ESTUDIANTE</h2>
            formulario para agregar un nuevo estudiante
            <form onSubmit={handleSubmit}>
                <input type="text" id="nombres" placeholder='Nombres' />
                <input type="text" id="apellidos" placeholder='Apellidos' />
                <input type="email" id="email" placeholder='Email' />
                <input type="text" id="sexo" placeholder='Sexo' />
                <input type="number" id="edad" placeholder='Edad' />
                <button type='submit'>Enviar</button>
            </form>
        </div>
    )
}

export default FormStudents