/*
 * Condiciones de uso oficiales de cada servicio, tomadas de https://www.icesi.edu.co/biblioteca/
 * (diciembre de 2026), con las mismas pestañas del sitio al aire.
 */
import type { SeccionCondiciones } from '../components/CondicionesDeUso';

export const CONDICIONES_COMPRA: SeccionCondiciones[] = [
  {
    titulo: 'Autorizaciones y permisos',
    grupos: [
      {
        puntos: [
          'La Biblioteca verifica si el material ya existe en la colección y define la cantidad y la edición.',
          'El jefe de departamento, el decano o el rector autoriza la temática; la Biblioteca autoriza las cantidades.',
          'La Biblioteca selecciona los proveedores según las directrices de la Jefatura de Compras.',
          'El material comprado se registra en la Biblioteca como parte del inventario.',
        ],
      },
      {
        subtitulo: '¿A qué centro de costos se carga?',
        puntos: [
          'Actividades académicas de pregrado y posgrado, y apoyo general a la investigación: CENCO de la Biblioteca.',
          'Proyectos de investigación: CENCO del proyecto.',
          'Educación Continua o compras especiales: su propio CENCO.',
        ],
      },
      {
        subtitulo: 'Compras hechas por fuera de la Biblioteca',
        puntos: [
          'Informa la compra a la Biblioteca.',
          'Haz la requisición de pago con la factura y la firma del decano o del jefe de departamento.',
          'Cuando se apruebe, recibes el reembolso.',
          'El cargo se asigna al CENCO que corresponda y el material se registra en el inventario.',
        ],
      },
      {
        subtitulo: 'Libros electrónicos',
        puntos: [
          'Se piden por el formulario y los gestiona la Biblioteca. Solo se compran los que pueda consultar toda la comunidad desde cualquier dispositivo.',
          'Los libros electrónicos para un solo dispositivo no se compran con el CENCO de la Biblioteca.',
        ],
      },
    ],
  },
  {
    titulo: 'Compromisos del usuario',
    grupos: [
      {
        puntos: [
          'Ser profesor o colaborador, con cualquier tipo de vinculación.',
          'Diligenciar el formulario de solicitud.',
          'Contar con la aprobación del jefe de departamento, el decano o el rector.',
          'Verificar que el material no esté en la Biblioteca, salvo que necesites ejemplares adicionales.',
          'Tener el gasto presupuestado o autorizado.',
          'Cuando el material esté disponible, la Biblioteca te notifica el cierre de la solicitud y su ubicación.',
        ],
      },
    ],
  },
  {
    titulo: 'Capacidad',
    grupos: [
      {
        puntos: [
          'Respuesta con las cotizaciones: 3 días hábiles.',
          'Compra nacional: 2 días si el material está en Cali; cerca de una semana si viene de otra ciudad.',
          'Compra internacional: 20 días en promedio; algunos materiales tardan hasta 2 meses.',
          'Procesamiento en la Biblioteca: máximo una semana.',
        ],
      },
    ],
  },
  {
    titulo: 'Compatibilidad',
    grupos: [
      {
        puntos: [
          'Aplican las directrices de la Oficina de Compras y Suministros para compras institucionales, selección y evaluación de proveedores, y compras internacionales.',
        ],
      },
    ],
  },
];

export const CONDICIONES_MATERIAL: SeccionCondiciones[] = [
  {
    titulo: 'Autorizaciones y permisos',
    grupos: [
      {
        subtitulo: 'Préstamo',
        puntos: [
          'Presenta tu carnet vigente (físico o virtual) o un documento con foto.',
          'No debes tener multas ni sanciones.',
          'Prestamos de lunes a viernes hasta las 8:30 p. m. y los sábados hasta las 4:30 p. m.',
        ],
      },
      {
        subtitulo: 'Renovación',
        puntos: [
          'Puedes renovar hasta 5 veces, en línea o en persona, si no tienes multas y el material no está reservado ni en alta demanda.',
          'La renovación la hace el titular del préstamo.',
        ],
      },
      {
        subtitulo: 'Devolución',
        puntos: ['En el módulo del segundo piso o en el buzón nocturno, antes de las 7:00 a. m.'],
      },
      {
        subtitulo: 'Multas',
        puntos: [
          'Colección de reserva: $5.000 por hora.',
          'General, Gencer, literatura, revistas, videos, CD, películas y periódicos: $7.000 por día.',
        ],
      },
    ],
  },
  {
    titulo: 'Compromisos del usuario',
    grupos: [
      {
        puntos: [
          'Estar presente al momento del préstamo.',
          'Informar si el material tiene daños cuando lo recibes.',
          'Cuidar el material y responder por él: si se daña o se pierde, debes reponerlo.',
          'Informar a la Biblioteca cualquier daño o pérdida.',
          'Tener presentes la fecha y la hora de devolución y renovar a tiempo.',
          'Cumplir las políticas de la Biblioteca.',
        ],
      },
    ],
  },
  {
    titulo: 'Seguridad',
    grupos: [{ puntos: ['El material tiene cinta magnética de seguridad y algunas colecciones son de acceso restringido.'] }],
  },
];

export const CONDICIONES_EQUIPOS: SeccionCondiciones[] = [
  {
    titulo: 'Autorizaciones y permisos',
    grupos: [
      {
        subtitulo: 'Requisitos',
        puntos: [
          'El préstamo es personal: presenta tu carnet y tu documento de identidad.',
          'Si perdiste o te robaron el documento, puedes presentar la licencia de conducción, o el denuncio con autorización de la Coordinación de Servicios.',
          'No debes tener multas ni sanciones.',
        ],
      },
      {
        subtitulo: 'Uso',
        puntos: [
          'Un equipo por usuario: un portátil y una diadema.',
          'Los equipos se usan solo dentro de la Universidad.',
          'El préstamo es de 1 a 5 horas y se renueva por 3 horas más, según la demanda.',
        ],
      },
      {
        subtitulo: 'Multas y sanciones',
        puntos: [
          'Retraso: $5.000 por hora o fracción y suspensión del servicio por 2 meses.',
          'No entregar el equipo antes del cierre (9:00 p. m. entre semana, 5:00 p. m. los sábados) o abandonarlo: suspensión por 2 meses.',
        ],
      },
    ],
  },
  {
    titulo: 'Compromisos del usuario',
    grupos: [
      {
        puntos: [
          'Estar presente al momento del préstamo.',
          'Verificar que el equipo funcione e informar las fallas.',
          'Tener presente la hora de devolución.',
          'Cuidar el equipo. Si se daña o se pierde, informa y responde por él según lo que defina SYRI Operaciones.',
          'Cumplir las políticas de la Biblioteca.',
        ],
      },
    ],
  },
  {
    titulo: 'Capacidad',
    grupos: [{ puntos: ['Portátiles: 26 Lenovo, 22 Dell y 30 HP.', 'Diademas: 36.', 'Las cantidades están sujetas al inventario.'] }],
  },
  { titulo: 'Compatibilidad', grupos: [{ puntos: ['No se permite modificar el hardware ni el software de los equipos.'] }] },
  {
    titulo: 'Seguridad',
    grupos: [
      {
        puntos: [
          'La configuración de los equipos está restringida por SYRI.',
          'Los equipos se guardan bajo llave en un área con cámaras.',
        ],
      },
    ],
  },
];

export const CONDICIONES_INTERBIBLIOTECARIO: SeccionCondiciones[] = [
  {
    titulo: 'Autorizaciones y permisos',
    grupos: [
      {
        subtitulo: 'Requisitos',
        puntos: [
          'Ser parte activa de la comunidad académica: pregrado, posgrado, profesores y colaboradores.',
          'El servicio funciona durante el semestre académico.',
          'No debes tener multas ni sanciones.',
          'Presenta tu carnet y tu documento de identidad.',
        ],
      },
      {
        subtitulo: 'Condiciones generales',
        puntos: [
          'El servicio no tiene costo.',
          'La biblioteca que presta crea tu perfil de usuario.',
          'La renovación depende de cada biblioteca.',
          'Las multas se reportan a tu universidad de origen y se pagan según su tarifa.',
        ],
      },
      {
        subtitulo: 'Convenios RUAV y 4U',
        puntos: [
          'Acércate a la biblioteca con tu carnet y tu documento de identidad.',
          'Puedes llevar hasta 2 materiales de colección general por una semana.',
        ],
      },
      {
        subtitulo: 'Convenios nacionales (fuera del Valle)',
        puntos: [
          'Verifica que el material esté disponible y diligencia el formulario.',
          'La Biblioteca gestiona la solicitud y te informa. Tarda cerca de 10 días hábiles.',
        ],
      },
    ],
  },
  {
    titulo: 'Compromisos del usuario',
    grupos: [
      {
        puntos: [
          'Usar el material según las directrices de la biblioteca que lo presta.',
          'Devolverlo en el plazo y responder por su integridad.',
          'En caso de pérdida, hurto o deterioro, reponerlo y quedar a paz y salvo.',
          'Pagar las multas en Icesi.',
        ],
      },
    ],
  },
  { titulo: 'Capacidad', grupos: [{ puntos: ['Bibliotecas con convenio: RUAV, Alianza 4U y convenios nacionales.'] }] },
  { titulo: 'Compatibilidad', grupos: [{ puntos: ['Aplican las condiciones de cada biblioteca participante.'] }] },
];

export const CONDICIONES_SALAS: SeccionCondiciones[] = [
  {
    titulo: 'Autorizaciones y permisos',
    grupos: [
      {
        puntos: [
          'No debes tener multas ni sanciones.',
          'Salas de estudio: máximo 2 horas. Salas de video: máximo 3 horas.',
        ],
      },
      {
        subtitulo: 'Multas y sanciones',
        puntos: [
          'Retraso en salas de video: $5.000 por hora o fracción.',
          'Mal uso o daño de la sala: suspensión por 2 meses.',
          'Consumo de alimentos: suspensión por 2 semanas a quien hizo la reserva.',
          'No entregar la sala antes del cierre o abandonarla: suspensión por 1 mes.',
        ],
      },
    ],
  },
  {
    titulo: 'Compromisos del usuario',
    grupos: [
      {
        puntos: [
          'Tener presente la hora de devolución.',
          'Cuidar el borrador, el control, las sillas, las mesas y las puertas.',
          'En las salas de video, responder por las llaves, el control y los materiales.',
          'Informar los daños de la sala o las fallas del televisor y del DVD.',
          'No consumir alimentos, fumar ni vapear.',
          'Cuidar tus objetos personales. Lo que se olvida pasa a objetos perdidos.',
          'Cumplir las políticas de la Biblioteca.',
        ],
      },
    ],
  },
  {
    titulo: 'Capacidad',
    grupos: [
      {
        subtitulo: '19 salas de estudio',
        puntos: ['6 salas para 4 personas.', '3 salas para 5 personas.', '9 salas para 6 personas.', '1 sala para 10 personas.'],
      },
      { subtitulo: '2 salas de video', puntos: ['Cada una para 9 personas.'] },
    ],
  },
  { titulo: 'Compatibilidad', grupos: [{ puntos: ['Las salas son de uso exclusivamente académico.'] }] },
  { titulo: 'Seguridad', grupos: [{ puntos: ['Las salas de video tienen llave.'] }] },
];

export const CONDICIONES_FORMACION: SeccionCondiciones[] = [
  {
    titulo: 'Autorizaciones y permisos',
    grupos: [
      {
        puntos: [
          'Diligencia el formulario de solicitud.',
          'La Biblioteca te escribe por correo cuando asigna el formador, así que registra tus datos actualizados.',
        ],
      },
    ],
  },
  {
    titulo: 'Compromisos del usuario',
    grupos: [
      {
        puntos: [
          'Indicar si necesitas sala de cómputo o un salón con sala móvil.',
          'Verificar la fecha antes de enviar la solicitud: una vez reservada la sala no se puede modificar y debes pedir una nueva sesión.',
          'Disponer del tiempo para la sesión.',
        ],
      },
    ],
  },
  {
    titulo: 'Capacidad',
    grupos: [
      {
        puntos: [
          'Las sesiones individuales o en grupos de 2 a 3 personas son en Servicios Especializados de Información (SEI), en el tercer piso.',
          'Las solicitudes se atienden en orden de programación. Si es necesario, acordamos contigo una nueva fecha.',
          'La disponibilidad depende de los espacios que administra SYRI Operaciones.',
        ],
      },
    ],
  },
];

export const CONDICIONES_SIMILITUD: SeccionCondiciones[] = [
  {
    titulo: 'Autorizaciones y permisos',
    grupos: [
      {
        puntos: [
          'El servicio es para estudiantes activos de pregrado y posgrado.',
          'Se reciben documentos académicos o de investigación relacionados con Icesi.',
          'Envía el documento a basesdedatos@listas.icesi.edu.co con tus datos de estudiante.',
          'Indica si es la primera revisión o la revisión única de la versión final, que queda en el banco de datos.',
          'Recibes respuesta en 48 horas.',
        ],
      },
    ],
  },
  {
    titulo: 'Compromisos del usuario',
    grupos: [
      {
        puntos: [
          'Responder por el contenido del documento.',
          'Eres responsable de compartir el reporte.',
          'No enviar documentos que ya entregaste en cursos de Intu con Turnitin® activo.',
          'Pedir una capacitación si no conoces la herramienta.',
        ],
      },
    ],
  },
  {
    titulo: 'Capacidad',
    grupos: [
      {
        puntos: [
          'El equipo SEI atiende las solicitudes según su capacidad operativa.',
          'El acompañamiento para interpretar el reporte es por correo, según disponibilidad.',
          'Atención: lunes a viernes de 8:00 a. m. a 9:00 p. m., ext. 4201 y 4163.',
        ],
      },
    ],
  },
  { titulo: 'Compatibilidad', grupos: [{ puntos: ['Archivos en PDF o Word.'] }] },
  {
    titulo: 'Seguridad',
    grupos: [
      {
        puntos: [
          'Los documentos y los reportes son confidenciales. El reporte es exclusivo del estudiante.',
          'Se almacenan en el correo y en OneDrive.',
          'Los documentos de versión final quedan en el banco de datos de Turnitin®.',
        ],
      },
    ],
  },
];
