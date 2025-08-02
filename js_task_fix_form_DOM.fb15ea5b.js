"use strict";document.querySelectorAll("form input").forEach(function(e){var t=e.name.charAt(0).toUpperCase()+e.name.slice(1);e.setAttribute("placeholder",t);var r=document.createElement("label");r.textContent=t,r.setAttribute("for",e.id),e.parentNode.prepend(r)});
//# sourceMappingURL=js_task_fix_form_DOM.fb15ea5b.js.map
