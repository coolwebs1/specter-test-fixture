// SPECTER TEST FIXTURE — synthetic inert content for scanner validation only
// Exercises: base64 payload (HIGH), hardcoded IP with outbound fetch (HIGH), eval (HIGH)

const payload = "c3BlY3Rlci10ZXN0LXBheWxvYWQtc2FmZS1pbmVydC1jb250ZW50LWZvci1zY2FubmVyLXZhbGlkYXRpb24=";

// RFC 5737 documentation IP — never routes to real infrastructure
fetch("192.0.2.1");

// Dynamic eval pattern — obfuscated code detection target
eval(atob(payload));
