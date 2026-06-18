/**
 * Helper utility to generate short, direct and fast WhatsApp reservation URLs 
 * customized specifically for each Divas Estética Integral service.
 */

export const getWhatsAppUrl = (serviceName?: string) => {
  const defaultText = "Hola DIVAS. Me gustaría reservar una cita. ¿Qué horarios tienen disponibles?";
  
  if (!serviceName) {
    return `https://wa.me/51957154742?text=${encodeURIComponent(defaultText)}`;
  }

  // Default custom text format if no specific key matches
  let customText = `Hola DIVAS. Deseo reservar el servicio de *${serviceName}*. ¿Qué horarios tienen disponibles?`;
  
  const textMapping: Record<string, string> = {
    // Limpiezas Faciales
    'Limpieza Facial Profunda': 'Hola DIVAS! Deseo reservar el servicio *Limpieza Facial Profunda (S/79)*. ¿Qué citas tienen disponibles?',
    'Limpieza Facial Luxury': 'Hola DIVAS! Deseo reservar el servicio *Limpieza Facial Luxury (S/100)*. ¿Qué citas libres tienen?',
    'Limpieza Facial Revitalizante': 'Hola DIVAS! Deseo agendar una *Limpieza Facial Revitalizante (S/90)*. ¿Qué horarios tienen?',

    // Tratamientos Especiales
    'Tratamiento Despigmentante': 'Hola DIVAS. Deseo reservar el *Tratamiento Despigmentante (S/100)*. ¿En qué horarios atienden?',
    'Coctel Pink Glow': 'Hola DIVAS. Me interesa el *Meso-Cóctel Pink Glow (S/200)* para iluminación. ¿Me confirman cupos libres?',
    'Exosomas V TECH': 'Hola DIVAS! Deseo reservar los *Exosomas V TECH Celular (S/399)*. ¿Qué horarios tienen libres?',
    'Plasma Rico en Plaquetas': 'Hola DIVAS. Deseo reservar el *Plasma Rico en Plaquetas (S/79)*. ¿Me indican cupos disponibles?',
    'HIFU Lifting Facial': 'Hola DIVAS. Deseo reservar el de tensado *HIFU Lifting Facial (S/229)*. ¿Cuándo tienen una cita?',
    'Plasma Capilar': 'Hola DIVAS. Deseo agendar el tratamiento de *Plasma Capilar (S/80)*. ¿Me confirman disponibilidad?',

    // Head Spa
    'DIVAS CALMA': 'Hola DIVAS! Deseo reservar el ritual de Head Spa *DIVAS CALMA (S/160)*. ¿Qué días tienen cupos disponibles?',
    'DIVAS CALMA Dúo': 'Hola DIVAS! Queremos reservar la sesión Dúo para el Head Spa *DIVAS CALMA (S/300)*. ¿Qué horarios tienen?',
    'DIVAS RENACER': 'Hola DIVAS! Deseo reservar el ritual *DIVAS RENACER Head Spa & Facial (S/230)*. ¿Qué horarios tienen?',
    'DIVAS RENACER Dúo': 'Hola DIVAS! Buscamos reservar una sesión Dúo para *DIVAS RENACER (S/450)*. ¿Me confirman disponibilidad?',
    'DIVAS ARMONÍA TOTAL': 'Hola DIVAS! Deseo reservar el ritual de 2 horas *DIVAS ARMONÍA TOTAL (S/290)*. ¿Qué fechas tienen libres?',
    'DIVAS ARMONÍA TOTAL Dúo': 'Hola DIVAS! Deseo agendar su ritual supremo Dúo *DIVAS ARMONÍA TOTAL (S/560)*. ¿Qué citas tienen?',

    // Masajes
    'DIVAS CALMA EXPRESS': 'Hola DIVAS. Me gustaría agendar un masaje *DIVAS CALMA EXPRESS (S/40)*. ¿Qué horarios tienen hoy?',
    'DIVAS ALIVIO': 'Hola DIVAS. Deseo reservar el masaje descontracturante *DIVAS ALIVIO (S/40)*. ¿Qué horarios tienen libres?',
    'DIVAS EQUILIBRIO': 'Hola DIVAS. Deseo reservar el masaje relajante corporal de 60 min *DIVAS EQUILIBRIO (S/80)*. ¿Qué fechas tienen?',
    'DIVAS LIBERACIÓN': 'Hola DIVAS. Deseo reservar el masaje descontracturante profundo *DIVAS LIBERACIÓN (S/80)*. ¿Me indican disponibilidad?',
    'DIVAS PLENITUD CORPORAL': 'Hola DIVAS. Deseo reservar el masaje largo de 90 min *DIVAS PLENITUD CORPORAL (S/120)*. ¿Qué citas tienen?',
  };

  // Normalized search key
  const nameLower = serviceName.toLowerCase();
  
  // Try exact or contains matching
  const matchedKey = Object.keys(textMapping).find(key => {
    const keyLower = key.toLowerCase();
    return nameLower.includes(keyLower) || keyLower.includes(nameLower);
  });

  if (matchedKey) {
    customText = textMapping[matchedKey];
  }

  return `https://wa.me/51957154742?text=${encodeURIComponent(customText)}`;
};

export const redirectToWhatsApp = (serviceName?: string) => {
  const url = getWhatsAppUrl(serviceName);
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

