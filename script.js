// Datos de programas (equivalente al servicio Angular)
const programs = [
    {
        id: 'ingenieria-sistemas',
        name: 'INGENIERÍA DE SISTEMAS',
        virtual: {
            tecnico: { neto: 3653500, conDescuento: 1670500, descuentoBase: 60.37 },
            tecnologico: { neto: 4513500, conDescuento: 2148000, descuentoBase: 57.86 },
            profesional: { neto: 5928500, conDescuento: 2400800, descuentoBase: 59.64 }
        },
        presencial: {
            tecnico: { neto: 4200000, conDescuento: 1890000, descuentoBase: 55.0 },
            tecnologico: { neto: 5100000, conDescuento: 2295000, descuentoBase: 55.0 },
            profesional: { neto: 6800000, conDescuento: 3060000, descuentoBase: 55.0 }
        }
    },
    {
        id: 'ingenieria-industrial',
        name: 'INGENIERÍA INDUSTRIAL',
        virtual: {
            tecnico: { neto: 3653500, conDescuento: 1670500, descuentoBase: 60.37 },
            tecnologico: { neto: 4513500, conDescuento: 2148000, descuentoBase: 57.86 },
            profesional: { neto: 5928500, conDescuento: 2400800, descuentoBase: 59.64 }
        },
        presencial: {
            tecnico: { neto: 4150000, conDescuento: 1867500, descuentoBase: 55.0 },
            tecnologico: { neto: 5050000, conDescuento: 2272500, descuentoBase: 55.0 },
            profesional: { neto: 6750000, conDescuento: 3037500, descuentoBase: 55.0 }
        }
    },
    {
        id: 'administracion-empresas',
        name: 'ADMINISTRACIÓN DE EMPRESAS',
        virtual: {
            tecnico: { neto: 3480800, conDescuento: 1671500, descuentoBase: 58.37 },
            tecnologico: { neto: 4307800, conDescuento: 2148000, descuentoBase: 58.37 },
            profesional: { neto: 5653800, conDescuento: 2400800, descuentoBase: 58.37 }
        },
        presencial: {
            tecnico: { neto: 3950000, conDescuento: 1777500, descuentoBase: 55.0 },
            tecnologico: { neto: 4850000, conDescuento: 2182500, descuentoBase: 55.0 },
            profesional: { neto: 6300000, conDescuento: 2835000, descuentoBase: 55.0 }
        }
    },
    {
        id: 'administracion-empresas-agroindustriales',
        name: 'ADMINISTRACIÓN DE EMPRESAS AGROINDUSTRIALES',
        virtual: {
            tecnico: { neto: 3480800, conDescuento: 1671500, descuentoBase: 58.37 },
            tecnologico: { neto: 4307800, conDescuento: 2148000, descuentoBase: 58.37 },
            profesional: { neto: 5653800, conDescuento: 2400800, descuentoBase: 58.37 }
        },
        presencial: {
            tecnico: { neto: 3900000, conDescuento: 1755000, descuentoBase: 55.0 },
            tecnologico: { neto: 4800000, conDescuento: 2160000, descuentoBase: 55.0 },
            profesional: { neto: 6250000, conDescuento: 2812500, descuentoBase: 55.0 }
        }
    },
    {
        id: 'administracion-seguridad-social',
        name: 'ADMINISTRACIÓN DE LA SEGURIDAD SOCIAL',
        virtual: {
            tecnico: { neto: 3480800, conDescuento: 1671500, descuentoBase: 58.37 },
            tecnologico: { neto: 4307800, conDescuento: 2148000, descuentoBase: 58.37 },
            profesional: { neto: 5653800, conDescuento: 2400800, descuentoBase: 58.37 }
        },
        presencial: {
            tecnico: { neto: 3850000, conDescuento: 1732500, descuentoBase: 55.0 },
            tecnologico: { neto: 4750000, conDescuento: 2137500, descuentoBase: 55.0 },
            profesional: { neto: 6200000, conDescuento: 2790000, descuentoBase: 55.0 }
        }
    },
    {
        id: 'publicidad-mercadeo',
        name: 'PUBLICIDAD Y MERCADEO',
        virtual: {
            tecnico: { neto: 3480800, conDescuento: 1671500, descuentoBase: 58.37 },
            tecnologico: { neto: 4307800, conDescuento: 2148000, descuentoBase: 58.37 },
            profesional: { neto: 5653800, conDescuento: 2400800, descuentoBase: 58.37 }
        },
        presencial: {
            tecnico: { neto: 4000000, conDescuento: 1800000, descuentoBase: 55.0 },
            tecnologico: { neto: 4900000, conDescuento: 2205000, descuentoBase: 55.0 },
            profesional: { neto: 6400000, conDescuento: 2880000, descuentoBase: 55.0 }
        }
    },
    {
        id: 'contaduria-publica',
        name: 'CONTADURÍA PÚBLICA',
        virtual: {
            tecnico: { neto: 3480800, conDescuento: 1671500, descuentoBase: 58.37 },
            tecnologico: { neto: 4307800, conDescuento: 2148000, descuentoBase: 58.37 },
            profesional: { neto: 5653800, conDescuento: 2400800, descuentoBase: 58.37 }
        },
        presencial: {
            tecnico: { neto: 3980000, conDescuento: 1791000, descuentoBase: 55.0 },
            tecnologico: { neto: 4880000, conDescuento: 2196000, descuentoBase: 55.0 },
            profesional: { neto: 6350000, conDescuento: 2857500, descuentoBase: 55.0 }
        }
    },
    {
        id: 'administracion-publica',
        name: 'ADMINISTRACIÓN PÚBLICA',
        virtual: {
            tecnico: { neto: 3480800, conDescuento: 1671500, descuentoBase: 58.37 },
            tecnologico: { neto: 4307800, conDescuento: 2148000, descuentoBase: 58.37 },
            profesional: { neto: 5653800, conDescuento: 2400800, descuentoBase: 58.37 }
        },
        presencial: {
            tecnico: { neto: 3920000, conDescuento: 1764000, descuentoBase: 55.0 },
            tecnologico: { neto: 4820000, conDescuento: 2169000, descuentoBase: 55.0 },
            profesional: { neto: 6280000, conDescuento: 2826000, descuentoBase: 55.0 }
        }
    },
    {
        id: 'comunicacion-social',
        name: 'COMUNICACIÓN SOCIAL',
        virtual: {
            tecnico: { neto: 3215800, conDescuento: 1671500, descuentoBase: 55.46 },
            tecnologico: { neto: 3977800, conDescuento: 2148000, descuentoBase: 55.46 },
            profesional: { neto: 5329800, conDescuento: 2400800, descuentoBase: 55.46 }
        },
        presencial: {
            tecnico: { neto: 3700000, conDescuento: 1665000, descuentoBase: 55.0 },
            tecnologico: { neto: 4600000, conDescuento: 2070000, descuentoBase: 55.0 },
            profesional: { neto: 6000000, conDescuento: 2700000, descuentoBase: 55.0 }
        }
    },
    {
        id: 'direccion-produccion-medios',
        name: 'DIRECCIÓN Y PRODUCCIÓN DE MEDIOS AUDIOVISUALES',
        virtual: {
            tecnico: { neto: 3215800, conDescuento: 1671500, descuentoBase: 55.46 },
            tecnologico: { neto: 3977800, conDescuento: 2148000, descuentoBase: 55.46 },
            profesional: { neto: 5329800, conDescuento: 2400800, descuentoBase: 55.46 }
        },
        presencial: {
            tecnico: { neto: 3750000, conDescuento: 1687500, descuentoBase: 55.0 },
            tecnologico: { neto: 4650000, conDescuento: 2092500, descuentoBase: 55.0 },
            profesional: { neto: 6050000, conDescuento: 2722500, descuentoBase: 55.0 }
        }
    },
    {
        id: 'diseno-grafico',
        name: 'DISEÑO GRÁFICO',
        virtual: {
            tecnico: { neto: 3653500, conDescuento: 1670500, descuentoBase: 60.37 },
            tecnologico: { neto: 4513500, conDescuento: 2148000, descuentoBase: 57.86 },
            profesional: { neto: 5928500, conDescuento: 2400800, descuentoBase: 59.64 }
        },
        presencial: {
            tecnico: { neto: 4100000, conDescuento: 1845000, descuentoBase: 55.0 },
            tecnologico: { neto: 5000000, conDescuento: 2250000, descuentoBase: 55.0 },
            profesional: { neto: 6700000, conDescuento: 3015000, descuentoBase: 55.0 }
        }
    }
];

// Variables globales
let currentConfig = {
    modalidad: 'virtual',
    nivel: 'tecnico',
    programa: '',
    descuentoPersonalizado: 50,
    numeroCuotas: 4
};

let currentCalculation = null;

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    loadPrograms();
    updateCalculation();
});

// Cargar programas en el select
function loadPrograms() {
    const programSelect = document.getElementById('programa');
    programSelect.innerHTML = '<option value="">Seleccione un programa</option>';
    
    programs.forEach(program => {
        const option = document.createElement('option');
        option.value = program.id;
        option.textContent = program.name;
        programSelect.appendChild(option);
    });
}

// Formatear moneda
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-CO', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Establecer modalidad
function setModalidad(modalidad) {
    currentConfig.modalidad = modalidad;
    
    // Actualizar botones
    document.getElementById('btn-virtual').classList.toggle('active', modalidad === 'virtual');
    document.getElementById('btn-presencial').classList.toggle('active', modalidad === 'presencial');
    
    updateCalculation();
}

// Actualizar valor del descuento
function updateDescuentoValue() {
    const descuentoSlider = document.getElementById('descuento');
    const descuentoValue = document.getElementById('descuento-value');
    currentConfig.descuentoPersonalizado = parseInt(descuentoSlider.value);
    descuentoValue.textContent = descuentoSlider.value;
}

// Actualizar valor de cuotas
function updateCuotasValue() {
    const cuotasSlider = document.getElementById('cuotas');
    const cuotasValue = document.getElementById('cuotas-value');
    currentConfig.numeroCuotas = parseInt(cuotasSlider.value);
    cuotasValue.textContent = cuotasSlider.value;
}

// Obtener configuración actual
function getCurrentConfig() {
    // Obtener nivel seleccionado
    const nivelRadios = document.querySelectorAll('input[name="nivel"]');
    for (const radio of nivelRadios) {
        if (radio.checked) {
            currentConfig.nivel = radio.value;
            break;
        }
    }
    
    // Obtener programa seleccionado
    const programSelect = document.getElementById('programa');
    currentConfig.programa = programSelect.value;
    
    // Obtener descuento y cuotas (ya se actualizan en tiempo real)
    currentConfig.descuentoPersonalizado = parseInt(document.getElementById('descuento').value);
    currentConfig.numeroCuotas = parseInt(document.getElementById('cuotas').value);
    
    return currentConfig;
}

// Calcular valores
function calculateValues(programId, nivel, modalidad, descuentoPersonalizado, numeroCuotas) {
    const program = programs.find(p => p.id === programId);
    if (!program) return null;
    
    const programData = program[modalidad][nivel];
    
    // Cálculos base
    const valorSinDescuento = programData.neto;
    const descuentoAmount = valorSinDescuento * (descuentoPersonalizado / 100);
    const valorTotal = valorSinDescuento - descuentoAmount;
    
    // Cálculo de matrícula (30% del valor total como cuota inicial)
    const porcentajeCuotaInicial = 30;
    const cuotaInicial = valorTotal * (porcentajeCuotaInicial / 100);
    const valorAFinanciar = valorTotal - cuotaInicial;
    
    // Cálculo de cuota mensual
    const cuotaMensual = valorAFinanciar / numeroCuotas;
    
    // Ahorros
    const ahorroTotal = valorSinDescuento - valorTotal;
    const ahorroFinanciado = valorSinDescuento - valorAFinanciar;
    
    return {
        valorMatricula: cuotaInicial,
        valorTotal: valorTotal,
        porcentajeCuotaInicial: porcentajeCuotaInicial,
        cuotaInicial: cuotaInicial,
        valorAFinanciar: valorAFinanciar,
        cuotaMensual: cuotaMensual,
        ahorroTotal: ahorroTotal,
        ahorroFinanciado: ahorroFinanciado,
        descuentoAplicado: descuentoPersonalizado,
        valorSinDescuento: valorSinDescuento
    };
}

// Generar cronograma de pagos
function generatePaymentSchedule(cuotaMensual, numeroCuotas) {
    const months = ['AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE', 'ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO'];
    const schedule = [];
    
    for (let i = 0; i < numeroCuotas; i++) {
        schedule.push({
            mes: months[i % 12],
            valor: cuotaMensual
        });
    }
    
    return schedule;
}

// Obtener nombre del programa
function getProgramName(programId) {
    const program = programs.find(p => p.id === programId);
    return program ? program.name : '';
}

// Obtener título del programa
function getProgramTitle(programName, nivel) {
    if (nivel === 'tecnico') {
        return `TÉCNICA PROFESIONAL EN ${programName}`;
    } else if (nivel === 'tecnologico') {
        return `TECNOLÓGICA EN ${programName}`;
    }
    return `PROFESIONAL EN ${programName}`;
}

// Actualizar cálculos
function updateCalculation() {
    const config = getCurrentConfig();
    
    // Actualizar título del simulador
    document.getElementById('simulator-title').textContent = `SIMULADOR ${config.nivel.toUpperCase()}`;
    
    // Si no hay programa seleccionado, ocultar resultados
    if (!config.programa || !config.nivel || !config.modalidad) {
        const resultsContent = document.getElementById('results-content');
        const noResults = document.getElementById('no-results');
        
        resultsContent.style.display = 'none';
        noResults.style.display = 'flex';
        return;
    }
    
    // Calcular valores
    const calculation = calculateValues(
        config.programa,
        config.nivel,
        config.modalidad,
        config.descuentoPersonalizado,
        config.numeroCuotas
    );
    
    if (!calculation) {
        const resultsContent = document.getElementById('results-content');
        const noResults = document.getElementById('no-results');
        
        resultsContent.style.display = 'none';
        noResults.style.display = 'flex';
        return;
    }
    
    currentCalculation = calculation;
    
    // Mostrar resultados
    const resultsContent = document.getElementById('results-content');
    const noResults = document.getElementById('no-results');
    
    resultsContent.style.display = 'block';
    noResults.style.display = 'none';
    
    // Actualizar información del programa
    const programName = getProgramName(config.programa);
    document.getElementById('program-badge').textContent = config.nivel.toUpperCase();
    document.getElementById('program-name').textContent = programName;
    document.getElementById('program-title').textContent = getProgramTitle(programName, config.nivel);
    
    // Actualizar resumen financiero
    document.getElementById('nivel-display').textContent = config.nivel.toUpperCase();
    document.getElementById('valor-neto').textContent = '$' + formatCurrency(calculation.valorSinDescuento);
    document.getElementById('ahorro-total').textContent = '$' + formatCurrency(calculation.ahorroTotal);
    document.getElementById('descuento-aplicado').textContent = calculation.descuentoAplicado + '%';
    document.getElementById('valor-total').textContent = '$' + formatCurrency(calculation.valorTotal);
    
    // Actualizar detalles de pago
    document.getElementById('modalidad-display').textContent = config.modalidad.toUpperCase();
    document.getElementById('semestres-display').textContent = `${config.numeroCuotas} de 3`;
    
    // Actualizar información de ahorros
    document.getElementById('ahorro-pago-total').textContent = '$' + formatCurrency(calculation.ahorroTotal);
    document.getElementById('ahorro-pago-financiado').textContent = '$' + formatCurrency(calculation.ahorroFinanciado);
    
    // Actualizar tabla de pagos
    document.getElementById('orden-valor').textContent = formatCurrency(calculation.valorTotal);
    document.getElementById('valor-matricula').textContent = '$ ' + formatCurrency(calculation.valorMatricula);
    document.getElementById('valor-total-pagar').textContent = '$ ' + formatCurrency(calculation.valorTotal);
    document.getElementById('porcentaje-cuota').textContent = calculation.porcentajeCuotaInicial + '%';
    document.getElementById('cuota-inicial').textContent = '$ ' + formatCurrency(calculation.cuotaInicial);
    document.getElementById('valor-financiar').textContent = '$ ' + formatCurrency(calculation.valorAFinanciar);
    document.getElementById('numero-cuotas').textContent = config.numeroCuotas;
    
    // Generar cronograma de pagos
    const schedule = generatePaymentSchedule(calculation.cuotaMensual, config.numeroCuotas);
    const cronogramaContainer = document.getElementById('cronograma-pagos');
    cronogramaContainer.innerHTML = '';
    
    schedule.forEach(payment => {
        const row = document.createElement('div');
        row.className = 'schedule-row';
        row.innerHTML = `
            <span>${payment.mes}</span>
            <span>$ ${formatCurrency(payment.valor)}</span>
        `;
        cronogramaContainer.appendChild(row);
    });
    
    // Actualizar sección de apoyo
    document.getElementById('descuento-texto').textContent = calculation.descuentoAplicado;
    document.getElementById('precio-original').textContent = '$' + formatCurrency(calculation.valorSinDescuento);
    document.getElementById('precio-final').textContent = '$' + formatCurrency(calculation.valorTotal);
    document.getElementById('ahorro-final').textContent = '$' + formatCurrency(calculation.ahorroTotal);
}

// Funciones de botones del header
function clearForm() {
    // Limpiar información del estudiante
    document.getElementById('nombre').value = '';
    document.getElementById('telefono').value = '';
    document.getElementById('correo').value = '';
    
    // Resetear configuración
    currentConfig = {
        modalidad: 'virtual',
        nivel: 'tecnico',
        programa: '',
        descuentoPersonalizado: 50,
        numeroCuotas: 4
    };
    
    // Resetear controles
    document.getElementById('btn-virtual').classList.add('active');
    document.getElementById('btn-presencial').classList.remove('active');
    
    document.querySelector('input[name="nivel"][value="tecnico"]').checked = true;
    document.getElementById('programa').value = '';
    document.getElementById('descuento').value = 50;
    document.getElementById('cuotas').value = 4;
    
    updateDescuentoValue();
    updateCuotasValue();
    updateCalculation();
}

function saveData() {
    const studentName = document.getElementById('nombre').value;
    const studentPhone = document.getElementById('telefono').value;
    const studentEmail = document.getElementById('correo').value;
    
    if (!studentName || !currentCalculation) {
        alert('Por favor complete la información del estudiante y seleccione un programa.');
        return;
    }
    
    const data = {
        estudiante: {
            nombre: studentName,
            telefono: studentPhone,
            correo: studentEmail
        },
        configuracion: currentConfig,
        calculo: currentCalculation,
        fecha: new Date().toISOString()
    };
    
    // Guardar en localStorage
    const savedData = JSON.parse(localStorage.getItem('simuladorData') || '[]');
    savedData.push(data);
    localStorage.setItem('simuladorData', JSON.stringify(savedData));
    
    alert('Datos guardados exitosamente.');
}

function compareOptions() {
    if (!currentCalculation) {
        alert('Por favor seleccione un programa para comparar opciones.');
        return;
    }
    
    const message = `Comparación de opciones de pago:

Pago total: $${formatCurrency(currentCalculation.ahorroTotal)} de ahorro
Pago financiado: $${formatCurrency(currentCalculation.ahorroFinanciado)} de ahorro

Valor original: $${formatCurrency(currentCalculation.valorSinDescuento)}
Valor con descuento: $${formatCurrency(currentCalculation.valorTotal)}
Descuento aplicado: ${currentCalculation.descuentoAplicado}%`;
    
    alert(message);
}