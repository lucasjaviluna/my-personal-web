---
title: "Inteligencia artificial en el desarrollo: del prompt al proceso"
description: "Una mirada práctica sobre contexto, verificación y aprendizaje para incorporar IA al trabajo de desarrollo de software."
date: "2026-12-30"
tags: [inteligencia artificial, desarrollo de software, aprendizaje]
draft: false
---

La inteligencia artificial ya forma parte de muchas conversaciones sobre desarrollo de software. A veces el foco está en cuánto código puede generar una herramienta o en qué tan rápido responde. Para mí, la pregunta más interesante es otra: **¿cómo incorporamos estas herramientas a nuestro proceso de trabajo para obtener resultados útiles y confiables?**

No se trata solamente de escribir una instrucción y aceptar el resultado. También necesitamos entender el problema, aportar contexto, revisar las decisiones y verificar que la solución se comporte como esperamos.

## El contexto cambia la calidad de la conversación

Pedir «agregá validación al formulario» puede producir una respuesta razonable, pero deja muchas preguntas abiertas. ¿Qué reglas de negocio aplican? ¿Dónde se muestran los errores? ¿Hay componentes y convenciones que debemos respetar? ¿Qué pruebas existen?

Una solicitud más útil incluye el objetivo, las restricciones y una forma de comprobar el resultado. Por ejemplo:

> En el formulario de registro, agregá validación para el correo electrónico. Usá el componente de error existente, no cambies el contrato con el backend y cubrí los casos de campo vacío, formato inválido y correo válido. Antes de modificar, identificá los archivos y las pruebas relacionadas.

El ejemplo no garantiza una solución correcta, pero ofrece información concreta para orientar el trabajo y facilita evaluar el resultado. El contexto también debe ser pertinente: compartir más archivos no necesariamente ayuda si incorporamos ruido o información sensible que no hace falta.

## Generar código es una parte del trabajo

Una herramienta puede ayudarnos a explorar alternativas, localizar código relacionado o proponer una implementación. La responsabilidad de entender qué cambió y por qué sigue siendo nuestra.

Antes de integrar un cambio, me parece importante revisar al menos estos puntos:

- **Comportamiento:** ¿resuelve el problema y contempla casos de error?
- **Diseño:** ¿respeta las convenciones y los límites de la aplicación?
- **Verificación:** ¿las pruebas cubren el comportamiento importante y realmente se ejecutaron?
- **Seguridad y privacidad:** ¿se manejan correctamente los permisos y los datos? ¿La herramienta recibió solo la información que estaba autorizada a procesar?
- **Mantenibilidad:** ¿el equipo podrá comprender y modificar la solución más adelante?

Una ejecución exitosa de pruebas aporta evidencia, pero no reemplaza una revisión. También puede haber requisitos que no estén cubiertos o pruebas que no detecten una regresión.

## Probar, medir y aprender

Para evaluar una forma de trabajo, conviene comenzar con tareas acotadas y comparar resultados. Por ejemplo, podemos elegir una tarea de frontend con criterios claros y registrar el tiempo total, las pruebas realizadas, los cambios necesarios después de la revisión y los problemas detectados.

Si comparamos con una tarea similar realizada sin asistencia, hay que tener en cuenta que dos tareas rara vez tienen exactamente la misma dificultad. No alcanza con medir el tiempo de generación: también cuenta el tiempo dedicado a preparar contexto, revisar y corregir. Una comparación pequeña sirve para aprender y ajustar el proceso, no para sacar conclusiones generales por sí sola.

## Una práctica para empezar

En la próxima tarea que elijas, probá este recorrido:

1. Escribí el objetivo y dos o tres criterios de aceptación verificables.
2. Indicá las restricciones técnicas y el contexto mínimo relevante, sin incluir información que no debas compartir.
3. Pedí una propuesta y revisá sus supuestos antes de aplicar cambios.
4. Revisá el código, ejecutá las pruebas pertinentes y probá los casos principales y de error.
5. Anotá qué funcionó, qué tuviste que corregir y qué información faltó.

Me interesa seguir explorando estas herramientas en profundidad para comprenderlas, compartir lo aprendido y construir mejores procesos de desarrollo. La tecnología evoluciona rápido; nuestro criterio para usarla y evaluar sus resultados merece la misma atención.
