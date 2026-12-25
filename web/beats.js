export const tracks=[['Menu Music',116,128],['Chiptune Battle',120,304]]
export const names=['Combinada','Pies y piernas','Dedos','Muñecas','Brazos','Hombros','Cuello','Torso','Respiración']
export function moves(seat){return [
[],
['Alterna pasos','Marcha suave','Eleva los talones','Toca al costado','Mueve el tobillo',seat?'Dobla una rodilla':'Flexiona las rodillas'],
['Mueve el índice','Pulgar con índice','Pulgar con medio','Pulgar con anular','Pulgar con meñique','Abre las manos','Cierra sin apretar'],
['Gira la muñeca','Flexiona la muñeca','Extiende la muñeca'],
['Dobla el brazo','Extiende el brazo','Eleva los brazos','Baja los brazos'],
['Sube los hombros','Baja los hombros','Gira un hombro'],
['Inclina la cabeza','Vuelve al centro','Gira la cabeza','Vuelve al centro'],
['Gira el torso','Vuelve al centro','Inclina el torso','Vuelve al centro','Redondea la espalda','Vuelve al centro',seat?'Bascula la pelvis':'Desplaza la cadera','Vuelve al centro'],
['Inhala a tu ritmo','Exhala y relaja']
]}
