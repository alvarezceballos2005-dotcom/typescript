type Email = {
  tipo: "email";
  correo: string;
};

type SMS = {
  tipo: "sms";
  telefono: string;
};

type Push = {
  tipo: "push";
  deviceId: string;
};

type Notificacion = Email | SMS | Push;

function enviarNotificacion(n: Notificacion) {
  if (n.tipo === "email") {
    console.log("Enviando email a", n.correo);
  } else if (n.tipo === "sms") {
    console.log("Enviando SMS a", n.telefono);
  } else {
    console.log("Enviando push a", n.deviceId);
  }
}