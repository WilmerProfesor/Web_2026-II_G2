import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from '../../Firebase/config.js';
import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Chip,
    InputAdornment,
    Snackbar,
    Alert,
    Tooltip,
    Divider,
} from '@mui/material';
import {
    PersonAdd as PersonAddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Save as SaveIcon,
    Cancel as CancelIcon,
    Search as SearchIcon,
    School as SchoolIcon,
    Male as MaleIcon,
    Female as FemaleIcon,
    Transgender as OtherIcon,
} from '@mui/icons-material';
import './Formulario.css';

const initialFormState = {
    id: null,
    nombres: '',
    apellidos: '',
    sexo: '',
    edad: '',
};

const initialStudents = [
    // { id: 1, nombres: 'Camila Andrea', apellidos: 'Gómez Ríos', sexo: 'Femenino', edad: 21 },
    // { id: 2, nombres: 'Juan Sebastián', apellidos: 'Martínez López', sexo: 'Masculino', edad: 23 },
];

const Formulario = () => {
    const [estudiantes, setEstudiantes] = useState(initialStudents);
    const [formData, setFormData] = useState(initialFormState);
    const [isEditing, setIsEditing] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [errors, setErrors] = useState({});
    const [notification, setNotification] = useState({
        open: false,
        message: '',
        severity: 'success',
    });

    useEffect(() => {
        const getData = async () => {
            const q = query(collection(db, "Estudiante"));

            const querySnapshot = await getDocs(q);
            const arrayData=[];
            querySnapshot.forEach((doc) => {
                let sex=doc.data().sexo==true?"Masculino":"Femenino";                
                // console.log(doc.id, " => ", doc.data().sexo);
                arrayData.push({...doc.data(), id:doc.id, sexo: sex})
            });
            setEstudiantes(arrayData);
        };
        getData();
    }, [])

    // Manejo de cambios en los inputs
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Limpiar error del campo al escribir
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    // Validación del formulario
    const validate = () => {
        const newErrors = {};
        if (!formData.nombres.trim()) newErrors.nombres = 'Los nombres son obligatorios';
        if (!formData.apellidos.trim()) newErrors.apellidos = 'Los apellidos son obligatorios';
        if (!formData.sexo) newErrors.sexo = 'Seleccione una opción';
        if (!formData.edad) {
            newErrors.edad = 'La edad es obligatoria';
        } else if (Number(formData.edad) < 1 || Number(formData.edad) > 120) {
            newErrors.edad = 'Ingrese una edad válida (1 - 120)';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Crear o Actualizar estudiante
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        if (isEditing) {
            setEstudiantes((prev) =>
                prev.map((est) =>
                    est.id === formData.id ? { ...formData, edad: Number(formData.edad) } : est
                )
            );
            showNotification('Estudiante actualizado correctamente', 'info');
            setIsEditing(false);
        } else {
            const newStudent = {
                ...formData,
                id: Date.now(),
                edad: Number(formData.edad),
            };
            setEstudiantes((prev) => [newStudent, ...prev]);
            showNotification('Estudiante registrado con éxito', 'success');
        }

        setFormData(initialFormState);
        setErrors({});
    };

    // Preparar edición
    const handleEdit = (estudiante) => {
        setFormData(estudiante);
        setIsEditing(true);
        setErrors({});
    };

    // Cancelar edición
    const handleCancelEdit = () => {
        setFormData(initialFormState);
        setIsEditing(false);
        setErrors({});
    };

    // Eliminar estudiante
    const handleDelete = (id) => {
        setEstudiantes((prev) => prev.filter((est) => est.id !== id));
        if (isEditing && formData.id === id) {
            handleCancelEdit();
        }
        showNotification('Estudiante eliminado de la lista', 'warning');
    };

    const showNotification = (message, severity) => {
        setNotification({ open: true, message, severity });
    };

    // Filtrado por búsqueda
    const filteredStudents = estudiantes.filter((est) =>
        `${est.nombres} ${est.apellidos}`.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Renderizado de Chip según sexo
    const renderSexoChip = (sexo) => {
        const config = {
            Masculino: { color: 'primary', icon: <MaleIcon fontSize="small" /> },
            Femenino: { color: 'secondary', icon: <FemaleIcon fontSize="small" /> },
            Otro: { color: 'default', icon: <OtherIcon fontSize="small" /> },
        };
        const current = config[sexo] || config.Otro;
        return (
            <Chip
                icon={current.icon}
                label={sexo}
                color={current.color}
                size="small"
                variant="outlined"
            />
        );
    };

    return (
        <Box className="crud-container">
            {/* Encabezado Principal */}
            <Box className="crud-header">
                <Box className="crud-title-group">
                    <SchoolIcon className="crud-header-icon" />
                    <div>
                        <Typography variant="h4" component="h1" className="crud-title">
                            Gestión de Estudiantes
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Registro académico, consulta y actualización de datos
                        </Typography>
                    </div>
                </Box>
                <Chip
                    label={`Total: ${estudiantes.length} ${estudiantes.length === 1 ? 'estudiante' : 'estudiantes'}`}
                    color="primary"
                    className="crud-counter-chip"
                />
            </Box>

            {/* Layout Principal: Formulario + Tabla */}
            <Box className="crud-grid">
                {/* Tarjeta del Formulario */}
                <Paper elevation={3} className="crud-form-card">
                    <Typography variant="h6" className="section-title">
                        {isEditing ? 'Editar Estudiante' : 'Nuevo Registro'}
                    </Typography>
                    <Divider sx={{ mb: 2.5 }} />

                    <form onSubmit={handleSubmit} noValidate className="crud-form">
                        <TextField
                            fullWidth
                            label="Nombres"
                            name="nombres"
                            value={formData.nombres}
                            onChange={handleChange}
                            error={Boolean(errors.nombres)}
                            helperText={errors.nombres}
                            placeholder="Ej. Laura Sofía"
                            variant="outlined"
                            size="medium"
                        />

                        <TextField
                            fullWidth
                            label="Apellidos"
                            name="apellidos"
                            value={formData.apellidos}
                            onChange={handleChange}
                            error={Boolean(errors.apellidos)}
                            helperText={errors.apellidos}
                            placeholder="Ej. Pérez Castro"
                            variant="outlined"
                            size="medium"
                        />

                        <Box className="form-row-split">
                            <TextField
                                select
                                fullWidth
                                label="Sexo"
                                name="sexo"
                                value={formData.sexo}
                                onChange={handleChange}
                                error={Boolean(errors.sexo)}
                                helperText={errors.sexo}
                                variant="outlined"
                            >
                                <MenuItem value="Femenino">Femenino</MenuItem>
                                <MenuItem value="Masculino">Masculino</MenuItem>
                                <MenuItem value="Otro">Otro</MenuItem>
                            </TextField>

                            <TextField
                                fullWidth
                                label="Edad"
                                name="edad"
                                type="number"
                                value={formData.edad}
                                onChange={handleChange}
                                error={Boolean(errors.edad)}
                                helperText={errors.edad}
                                inputProps={{ min: 1, max: 120 }}
                                variant="outlined"
                            />
                        </Box>

                        <Box className="form-actions">
                            <Button
                                type="submit"
                                variant="contained"
                                color={isEditing ? 'warning' : 'primary'}
                                fullWidth
                                size="large"
                                startIcon={isEditing ? <SaveIcon /> : <PersonAddIcon />}
                                className="btn-submit"
                            >
                                {isEditing ? 'Guardar Cambios' : 'Registrar Estudiante'}
                            </Button>

                            {isEditing && (
                                <Button
                                    type="button"
                                    variant="outlined"
                                    color="inherit"
                                    fullWidth
                                    size="large"
                                    startIcon={<CancelIcon />}
                                    onClick={handleCancelEdit}
                                >
                                    Cancelar
                                </Button>
                            )}
                        </Box>
                    </form>
                </Paper>

                {/* Tarjeta de la Tabla CRUD */}
                <Paper elevation={3} className="crud-table-card">
                    <Box className="table-toolbar">
                        <Typography variant="h6" className="section-title">
                            Listado de Estudiantes
                        </Typography>
                        <TextField
                            size="small"
                            placeholder="Buscar por nombre o apellido..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon color="action" />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Box>

                    <TableContainer className="table-wrapper">
                        <Table stickyHeader aria-label="tabla de estudiantes">
                            <TableHead>
                                <TableRow>
                                    <TableCell className="table-header-cell">Nombres</TableCell>
                                    <TableCell className="table-header-cell">Apellidos</TableCell>
                                    <TableCell className="table-header-cell">Sexo</TableCell>
                                    <TableCell className="table-header-cell" align="center">
                                        Edad
                                    </TableCell>
                                    <TableCell className="table-header-cell" align="right">
                                        Acciones
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredStudents.length > 0 ? (
                                    filteredStudents.map((est) => (
                                        <TableRow
                                            key={est.id}
                                            hover
                                            selected={isEditing && formData.id === est.id}
                                            className="table-row"
                                        >
                                            <TableCell sx={{ fontWeight: 500 }}>{est.nombres}</TableCell>
                                            <TableCell>{est.apellidos}</TableCell>
                                            <TableCell>{renderSexoChip(est.sexo)}</TableCell>
                                            <TableCell align="center">{est.edad} años</TableCell>
                                            <TableCell align="right">
                                                <Tooltip title="Editar">
                                                    <IconButton
                                                        color="primary"
                                                        size="small"
                                                        onClick={() => handleEdit(est)}
                                                    >
                                                        <EditIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Eliminar">
                                                    <IconButton
                                                        color="error"
                                                        size="small"
                                                        onClick={() => handleDelete(est.id)}
                                                    >
                                                        <DeleteIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                                            <Typography variant="body1" color="text.secondary">
                                                {searchTerm
                                                    ? 'No se encontraron estudiantes con ese criterio.'
                                                    : 'No hay estudiantes registrados aún.'}
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </Box>

            {/* Notificaciones flotantes */}
            <Snackbar
                open={notification.open}
                autoHideDuration={3000}
                onClose={() => setNotification({ ...notification, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert
                    onClose={() => setNotification({ ...notification, open: false })}
                    severity={notification.severity}
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    {notification.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default Formulario;