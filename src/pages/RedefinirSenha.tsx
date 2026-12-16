import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase/client'
import { Lock, Eye, EyeOff, CheckCircle2, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react'
const logomarca =
  'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNTAwIDMwMCIgd2lkdGg9IjE1MDAiIGhlaWdodD0iMzAwIj4KICA8dGl0bGU+dGVjZ3J1YXM8L3RpdGxlPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAsMjgpIHNjYWxlKDAuNDIpIj4KICAgIDxwYXRoIGQ9Ik0gNDkgNTg2IEwgMCA1ODYgTCAwIDUzOCBDIDAgNTEyIDAgNDkwIDEgNDkwIEMgMSA0OTAgMTMgNTAyIDI3IDUxNiBDIDQxIDUzMCA1MyA1NDIgNTQgNTQyIEMgNTUgNTQyIDY1IDU1MiA3NyA1NjMgQyA4OCA1NzUgOTggNTg1IDk4IDU4NSBDIDk4IDU4NiA3NiA1ODYgNDkgNTg2IFoiIGZpbGw9IiNGRjgwMTUiLz48cGF0aCBkPSJNIDM3NiA1ODYgTCAzMDggNTg2IEwgMjk5IDU3NiBDIDI5NCA1NzEgMjg5IDU2NiAyODggNTY2IEMgMjg4IDU2NiAyNzMgNTUyIDI1NiA1MzUgQyAyMzkgNTE4IDIyNSA1MDQgMjI0IDUwNCBDIDIyMyA1MDQgMjIwIDUwMiAyMTcgNDk5IEMgMjE0IDQ5NiAyMTIgNDkyIDIxMiA0OTIgQyAyMTIgNDkwIDIyNSA0OTAgMzI5IDQ5MCBMIDQ0NSA0OTAgTCA0NjUgNDcwIEMgNDc2IDQ1OSA0ODUgNDUwIDQ4NiA0NTAgQyA0ODcgNDUwIDUwMSA0MzYgNTE4IDQxOSBDIDUzNSA0MDIgNTQ5IDM4OCA1NTAgMzg4IEMgNTUxIDM4OCA1NjAgMzc5IDU3MSAzNjkgQyA1ODEgMzU4IDU5MCAzNDkgNTkwIDM0OSBDIDU5MCAzNDggNDU3IDM0OCAyOTUgMzQ4IEwgMCAzNDggTCAwIDMxNyBDIDAgMjkyIDAgMjg3IDEgMjg1IEMgMiAyODUgNCAyODQgNiAyODQgQyA4IDI4NCAxMCAyODQgMTAgMjgzIEMgMTAgMjgyIDEyIDI4MiAxNCAyODIgQyAxNiAyODIgMTggMjgyIDE4IDI4MSBDIDE4IDI4MCAyMCAyODAgMjIgMjgwIEMgMjQgMjgwIDI2IDI4MCAyNiAyNzkgQyAyNiAyNzggMjggMjc4IDMwIDI3OCBDIDMyIDI3OCAzNCAyNzggMzQgMjc3IEMgMzQgMjc2IDM2IDI3NiAzOSAyNzYgQyA0MiAyNzYgNDQgMjc2IDQ0IDI3NSBDIDQ0IDI3NCA0NiAyNzQgNDggMjc0IEMgNTAgMjc0IDUyIDI3NCA1MiAyNzMgQyA1MiAyNzIgNTQgMjcyIDU2IDI3MiBDIDU4IDI3MiA2MCAyNzIgNjAgMjcxIEMgNjAgMjcwIDYyIDI3MCA2NCAyNzAgQyA2NiAyNzAgNjggMjcwIDY4IDI2OSBDIDY4IDI2OCA3MCAyNjggNzIgMjY4IEMgNzQgMjY4IDc2IDI2OCA3NiAyNjcgQyA3NiAyNjYgNzggMjY2IDgwIDI2NiBDIDgyIDI2NiA4NCAyNjYgODQgMjY1IEMgODQgMjY0IDg2IDI2NCA4OCAyNjQgQyA5MCAyNjQgOTIgMjY0IDkyIDI2MyBDIDkyIDI2MiA5NCAyNjIgOTYgMjYyIEMgOTggMjYyIDEwMCAyNjIgMTAwIDI2MSBDIDEwMCAyNjAgMTAyIDI2MCAxMDUgMjYwIEMgMTA4IDI2MCAxMTAgMjYwIDExMCAyNTkgQyAxMTAgMjU4IDExMiAyNTggMTE0IDI1OCBDIDExNiAyNTggMTE4IDI1OCAxMTggMjU3IEMgMTE4IDI1NiAxMjAgMjU2IDEyMiAyNTYgQyAxMjQgMjU2IDEyNiAyNTYgMTI2IDI1NSBDIDEyNiAyNTQgMTI4IDI1NCAxMzAgMjU0IEMgMTMyIDI1NCAxMzQgMjU0IDEzNCAyNTMgQyAxMzQgMjUyIDEzNiAyNTIgMTM4IDI1MiBDIDE0MCAyNTIgMTQyIDI1MiAxNDIgMjUxIEMgMTQyIDI1MCAxNDQgMjUwIDE0NiAyNTAgQyAxNDggMjUwIDE1MCAyNTAgMTUwIDI0OSBDIDE1MCAyNDggMTUyIDI0OCAxNTUgMjQ4IEMgMTU4IDI0OCAxNjAgMjQ4IDE2MCAyNDcgQyAxNjAgMjQ2IDE2MiAyNDYgMTY0IDI0NiBDIDE2NiAyNDYgMTY4IDI0NiAxNjggMjQ1IEMgMTY4IDI0NCAxNzAgMjQ0IDE3MiAyNDQgQyAxNzQgMjQ0IDE3NiAyNDQgMTc2IDI0MyBDIDE3NiAyNDIgMTc4IDI0MiAxODAgMjQyIEMgMTgyIDI0MiAxODQgMjQyIDE4NCAyNDEgQyAxODQgMjQwIDE4NiAyNDAgMTg4IDI0MCBDIDE5MCAyNDAgMTkyIDI0MCAxOTIgMjM5IEMgMTkyIDIzOCAxOTQgMjM4IDE5NiAyMzggQyAxOTggMjM4IDIwMCAyMzggMjAwIDIzNyBDIDIwMCAyMzYgMjAyIDIzNiAyMDQgMjM2IEMgMjA2IDIzNiAyMDggMjM2IDIwOCAyMzUgQyAyMDggMjM0IDIxMCAyMzQgMjEzIDIzNCBDIDIxNiAyMzQgMjE4IDIzNCAyMTggMjMzIEMgMjE4IDIzMiAyMTkgMjMyIDIyMCAyMzIgQyAyMjIgMjMyIDIyMiAyMzMgMjIyIDI1OSBMIDIyMiAyODYgTCAyOTYgMjg2IEwgMzcwIDI4NiBMIDM3MCAyNDEgQyAzNzAgMTk3IDM3MCAxOTYgMzcyIDE5NiBDIDM3MyAxOTYgMzc0IDE5NiAzNzQgMTk1IEMgMzc0IDE5NCAzNzYgMTk0IDM3OCAxOTQgQyAzODAgMTk0IDM4MiAxOTQgMzgyIDE5MyBDIDM4MiAxOTIgMzg0IDE5MiAzODYgMTkyIEMgMzg4IDE5MiAzOTAgMTkyIDM5MCAxOTEgQyAzOTAgMTkwIDM5MiAxOTAgMzk0IDE5MCBDIDM5NiAxOTAgMzk4IDE5MCAzOTggMTg5IEMgMzk4IDE4OCA0MDAgMTg4IDQwMiAxODggQyA0MDQgMTg4IDQwNiAxODggNDA2IDE4NyBDIDQwNiAxODYgNDA4IDE4NiA0MTEgMTg2IEMgNDE0IDE4NiA0MTYgMTg2IDQxNiAxODUgQyA0MTYgMTg0IDQxOCAxODQgNDIwIDE4NCBDIDQyMiAxODQgNDI0IDE4NCA0MjQgMTgzIEMgNDI0IDE4MiA0MjYgMTgyIDQyOCAxODIgQyA0MzAgMTgyIDQzMiAxODIgNDMyIDE4MSBDIDQzMiAxODAgNDM0IDE4MCA0MzYgMTgwIEMgNDM4IDE4MCA0NDAgMTgwIDQ0MCAxNzkgQyA0NDAgMTc4IDQ0MiAxNzggNDQ0IDE3OCBDIDQ0NiAxNzggNDQ4IDE3OCA0NDggMTc3IEMgNDQ4IDE3NiA0NTAgMTc2IDQ1MiAxNzYgQyA0NTQgMTc2IDQ1NiAxNzYgNDU2IDE3NSBDIDQ1NiAxNzQgNDU4IDE3NCA0NjAgMTc0IEMgNDYyIDE3NCA0NjQgMTc0IDQ2NCAxNzMgQyA0NjQgMTcyIDQ2NiAxNzIgNDY4IDE3MiBDIDQ3MCAxNzIgNDcyIDE3MiA0NzIgMTcxIEMgNDcyIDE3MCA0NzQgMTcwIDQ3NyAxNzAgQyA0ODAgMTcwIDQ4MiAxNzAgNDgyIDE2OSBDIDQ4MiAxNjggNDg0IDE2OCA0ODYgMTY4IEMgNDg4IDE2OCA0OTAgMTY4IDQ5MCAxNjcgQyA0OTAgMTY2IDQ5MiAxNjYgNDk0IDE2NiBDIDQ5NiAxNjYgNDk4IDE2NiA0OTggMTY1IEMgNDk4IDE2NCA1MDAgMTY0IDUwMiAxNjQgQyA1MDQgMTY0IDUwNiAxNjQgNTA2IDE2MyBDIDUwNiAxNjIgNTA4IDE2MiA1MTAgMTYyIEMgNTEyIDE2MiA1MTQgMTYyIDUxNCAxNjEgQyA1MTQgMTYwIDUxNiAxNjAgNTE4IDE2MCBDIDUyMCAxNjAgNTIyIDE2MCA1MjIgMTU5IEMgNTIyIDE1OCA1MjQgMTU4IDUyNiAxNTggQyA1MjggMTU4IDUzMCAxNTggNTMwIDE1NyBDIDUzMCAxNTYgNTMyIDE1NiA1MzQgMTU2IEMgNTM2IDE1NiA1MzggMTU2IDUzOCAxNTUgQyA1MzggMTU0IDU0MCAxNTQgNTQzIDE1NCBDIDU0NiAxNTQgNTQ4IDE1NCA1NDggMTUzIEMgNTQ4IDE1MiA1NTAgMTUyIDU1MiAxNTIgQyA1NTQgMTUyIDU1NiAxNTIgNTU2IDE1MSBDIDU1NiAxNTAgNTU4IDE1MCA1NjAgMTUwIEMgNTYyIDE1MCA1NjQgMTUwIDU2NCAxNDkgQyA1NjQgMTQ4IDU2NiAxNDggNTY4IDE0OCBDIDU3MCAxNDggNTcyIDE0OCA1NzIgMTQ3IEMgNTcyIDE0NiA1NzQgMTQ2IDU3NiAxNDYgQyA1NzggMTQ2IDU4MCAxNDYgNTgwIDE0NSBDIDU4MCAxNDQgNTgyIDE0NCA1ODQgMTQ0IEMgNTg2IDE0NCA1ODggMTQ0IDU4OCAxNDMgQyA1ODggMTQyIDU4OSAxNDIgNTkwIDE0MiBDIDU5MiAxNDIgNTkyIDE0MyA1OTIgMzUzIEwgNTkyIDU2NCBMIDUxOCA1NjQgTCA0NDQgNTY0IEwgNDQ0IDU3NSBMIDQ0NCA1ODYgTCAzNzYgNTg2IFoiIGZpbGw9IiNGRjgwMTUiLz48cGF0aCBkPSJNIDMgMTQyIEwgMCAxNDIgTCAwIDcxIEwgMCAwIEwgMjkyIDAgQyA0ODYgMCA1ODQgMCA1ODQgMSBDIDU4NCAyIDU4MiAyIDU4MCAyIEMgNTc4IDIgNTc2IDIgNTc2IDMgQyA1NzYgNCA1NzQgNCA1NzIgNCBDIDU3MCA0IDU2OCA0IDU2OCA1IEMgNTY4IDYgNTY2IDYgNTY0IDYgQyA1NjIgNiA1NjAgNiA1NjAgNyBDIDU2MCA4IDU1OCA4IDU1NiA4IEMgNTU0IDggNTUyIDggNTUyIDkgQyA1NTIgMTAgNTUwIDEwIDU0NyAxMCBDIDU0NCAxMCA1NDIgMTAgNTQyIDExIEMgNTQyIDEyIDU0MCAxMiA1MzggMTIgQyA1MzYgMTIgNTM0IDEyIDUzNCAxMyBDIDUzNCAxNCA1MzIgMTQgNTMwIDE0IEMgNTI4IDE0IDUyNiAxNCA1MjYgMTUgQyA1MjYgMTYgNTI0IDE2IDUyMiAxNiBDIDUyMCAxNiA1MTggMTYgNTE4IDE3IEMgNTE4IDE4IDUxNiAxOCA1MTQgMTggQyA1MTIgMTggNTEwIDE4IDUxMCAxOSBDIDUxMCAyMCA1MDggMjAgNTA2IDIwIEMgNTA0IDIwIDUwMiAyMCA1MDIgMjEgQyA1MDIgMjIgNTAwIDIyIDQ5OCAyMiBDIDQ5NiAyMiA0OTQgMjIgNDk0IDIzIEMgNDk0IDI0IDQ5MiAyNCA0OTAgMjQgQyA0ODggMjQgNDg2IDI0IDQ4NiAyNSBDIDQ4NiAyNiA0ODQgMjYgNDgxIDI2IEMgNDc4IDI2IDQ3NiAyNiA0NzYgMjcgQyA0NzYgMjggNDc0IDI4IDQ3MiAyOCBDIDQ3MCAyOCA0NjggMjggNDY4IDI5IEMgNDY4IDMwIDQ2NiAzMCA0NjQgMzAgQyA0NjIgMzAgNDYwIDMwIDQ2MCAzMSBDIDQ2MCAzMiA0NTggMzIgNDU2IDMyIEMgNDU0IDMyIDQ1MiAzMiA0NTIgMzMgQyA0NTIgMzQgNDUwIDM0IDQ0OCAzNCBDIDQ0NiAzNCA0NDQgMzQgNDQ0IDM1IEMgNDQ0IDM2IDQ0MiAzNiA0NDAgMzYgQyA0MzggMzYgNDM2IDM2IDQzNiAzNyBDIDQzNiAzOCA0MzQgMzggNDMyIDM4IEMgNDMwIDM4IDQyOCAzOCA0MjggMzkgQyA0MjggNDAgNDI2IDQwIDQyNCA0MCBDIDQyMiA0MCA0MjAgNDAgNDIwIDQxIEMgNDIwIDQyIDQxOCA0MiA0MTUgNDIgQyA0MTIgNDIgNDEwIDQyIDQxMCA0MyBDIDQxMCA0NCA0MDggNDQgNDA2IDQ0IEMgNDA0IDQ0IDQwMiA0NCA0MDIgNDUgQyA0MDIgNDYgNDAwIDQ2IDM5OCA0NiBDIDM5NiA0NiAzOTQgNDYgMzk0IDQ3IEMgMzk0IDQ4IDM5MiA0OCAzOTAgNDggQyAzODggNDggMzg2IDQ4IDM4NiA0OSBDIDM4NiA1MCAzODQgNTAgMzgyIDUwIEMgMzgwIDUwIDM3OCA1MCAzNzggNTEgQyAzNzggNTIgMzc2IDUyIDM3NCA1MiBDIDM3MiA1MiAzNzAgNTIgMzcwIDUzIEMgMzcwIDU0IDM2OCA1NCAzNjYgNTQgQyAzNjQgNTQgMzYyIDU0IDM2MiA1NSBDIDM2MiA1NiAzNjAgNTYgMzU3IDU2IEMgMzU0IDU2IDM1MiA1NiAzNTIgNTcgQyAzNTIgNTggMzUwIDU4IDM0OCA1OCBDIDM0NiA1OCAzNDQgNTggMzQ0IDU5IEMgMzQ0IDYwIDM0MiA2MCAzNDAgNjAgQyAzMzggNjAgMzM2IDYwIDMzNiA2MSBDIDMzNiA2MiAzMzQgNjIgMzMyIDYyIEMgMzMwIDYyIDMyOCA2MiAzMjggNjMgQyAzMjggNjQgMzI2IDY0IDMyNCA2NCBDIDMyMiA2NCAzMjAgNjQgMzIwIDY1IEMgMzIwIDY2IDMxOCA2NiAzMTYgNjYgQyAzMTQgNjYgMzEyIDY2IDMxMiA2NyBDIDMxMiA2OCAzMTAgNjggMzA4IDY4IEMgMzA2IDY4IDMwNCA2OCAzMDQgNjkgQyAzMDQgNzAgMzAyIDcwIDMwMCA3MCBDIDI5OCA3MCAyOTYgNzAgMjk2IDcxIEMgMjk2IDcyIDI5NCA3MiAyOTEgNzIgQyAyODggNzIgMjg2IDcyIDI4NiA3MyBDIDI4NiA3NCAyODQgNzQgMjgyIDc0IEMgMjgwIDc0IDI3OCA3NCAyNzggNzUgQyAyNzggNzYgMjc2IDc2IDI3NCA3NiBDIDI3MiA3NiAyNzAgNzYgMjcwIDc3IEMgMjcwIDc4IDI2OCA3OCAyNjYgNzggQyAyNjQgNzggMjYyIDc4IDI2MiA3OSBDIDI2MiA4MCAyNjAgODAgMjU4IDgwIEMgMjU2IDgwIDI1NCA4MCAyNTQgODEgQyAyNTQgODIgMjUyIDgyIDI1MCA4MiBDIDI0OCA4MiAyNDYgODIgMjQ2IDgzIEMgMjQ2IDg0IDI0NCA4NCAyNDIgODQgQyAyNDAgODQgMjM4IDg0IDIzOCA4NSBDIDIzOCA4NiAyMzYgODYgMjM0IDg2IEMgMjMyIDg2IDIzMCA4NiAyMzAgODcgQyAyMzAgODggMjI4IDg4IDIyNSA4OCBDIDIyMiA4OCAyMjAgODggMjIwIDg5IEMgMjIwIDkwIDIxOCA5MCAyMTYgOTAgQyAyMTQgOTAgMjEyIDkwIDIxMiA5MSBDIDIxMiA5MiAyMTAgOTIgMjA4IDkyIEMgMjA2IDkyIDIwNCA5MiAyMDQgOTMgQyAyMDQgOTQgMjAyIDk0IDIwMCA5NCBDIDE5OCA5NCAxOTYgOTQgMTk2IDk1IEMgMTk2IDk2IDE5NCA5NiAxOTIgOTYgQyAxOTAgOTYgMTg4IDk2IDE4OCA5NyBDIDE4OCA5OCAxODYgOTggMTg0IDk4IEMgMTgyIDk4IDE4MCA5OCAxODAgOTkgQyAxODAgMTAwIDE3OCAxMDAgMTc2IDEwMCBDIDE3NCAxMDAgMTcyIDEwMCAxNzIgMTAxIEMgMTcyIDEwMiAxNzAgMTAyIDE2OCAxMDIgQyAxNjYgMTAyIDE2NCAxMDIgMTY0IDEwMyBDIDE2NCAxMDQgMTYyIDEwNCAxNTkgMTA0IEMgMTU2IDEwNCAxNTQgMTA0IDE1NCAxMDUgQyAxNTQgMTA2IDE1MyAxMDYgMTUxIDEwNiBDIDE0OSAxMDYgMTQ4IDEwNiAxNDggMTA3IEMgMTQ4IDEwOCAxNDYgMTA4IDE0MyAxMDggQyAxNDAgMTA4IDEzOCAxMDggMTM4IDEwOSBDIDEzOCAxMTAgMTM2IDExMCAxMzQgMTEwIEMgMTMyIDExMCAxMzAgMTEwIDEzMCAxMTEgQyAxMzAgMTEyIDEyOCAxMTIgMTI2IDExMiBDIDEyNCAxMTIgMTIyIDExMiAxMjIgMTEzIEMgMTIyIDExNCAxMjAgMTE0IDExOCAxMTQgQyAxMTYgMTE0IDExNCAxMTQgMTE0IDExNSBDIDExNCAxMTYgMTEyIDExNiAxMTAgMTE2IEMgMTA4IDExNiAxMDYgMTE2IDEwNiAxMTcgQyAxMDYgMTE4IDEwNCAxMTggMTAyIDExOCBDIDEwMCAxMTggOTggMTE4IDk4IDExOSBDIDk4IDEyMCA5NiAxMjAgOTQgMTIwIEMgOTIgMTIwIDkwIDEyMCA5MCAxMjEgQyA5MCAxMjIgODggMTIyIDg2IDEyMiBDIDg0IDEyMiA4MiAxMjIgODIgMTIzIEMgODIgMTI0IDgwIDEyNCA3NyAxMjQgQyA3NCAxMjQgNzIgMTI0IDcyIDEyNSBDIDcyIDEyNiA3MCAxMjYgNjggMTI2IEMgNjYgMTI2IDY0IDEyNiA2NCAxMjcgQyA2NCAxMjggNjIgMTI4IDYwIDEyOCBDIDU4IDEyOCA1NiAxMjggNTYgMTI5IEMgNTYgMTMwIDU0IDEzMCA1MiAxMzAgQyA1MCAxMzAgNDggMTMwIDQ4IDEzMSBDIDQ4IDEzMiA0NiAxMzIgNDQgMTMyIEMgNDIgMTMyIDQwIDEzMiA0MCAxMzMgQyA0MCAxMzQgMzggMTM0IDM1IDEzNCBDIDMyIDEzNCAzMCAxMzQgMzAgMTM1IEMgMzAgMTM2IDI4IDEzNiAyNiAxMzYgQyAyNCAxMzYgMjIgMTM2IDIyIDEzNyBDIDIyIDEzOCAyMCAxMzggMTggMTM4IEMgMTYgMTM4IDE0IDEzOCAxNCAxMzkgQyAxNCAxNDAgMTIgMTQwIDEwIDE0MCBDIDggMTQwIDYgMTQwIDYgMTQxIEMgNiAxNDIgNSAxNDIgMyAxNDIgWiIgZmlsbD0iI0ZGODAxNSIvPgogIDwvZz4KICA8dGV4dCB4PSIzMDAiIHk9IjIxMiIgZm9udC1mYW1pbHk9IkJydXRhbE1pbGsgTm8yLCBNb250c2VycmF0LCBBcmlhbCBCbGFjaywgc2Fucy1zZXJpZiIKICAgICAgICBmb250LXdlaWdodD0iODAwIiBmb250LXNpemU9IjIwMCIgbGV0dGVyLXNwYWNpbmc9Ii00IiBmaWxsPSIjRkZGRkZGIj5URUM8L3RleHQ+CiAgPHRleHQgeD0iNzE4IiB5PSIyMTIiIGZvbnQtZmFtaWx5PSJCcnV0YWxNaWxrIE5vMiwgTW9udHNlcnJhdCwgQXJpYWwgQmxhY2ssIHNhbnMtc2VyaWYiCiAgICAgICAgZm9udC13ZWlnaHQ9IjgwMCIgZm9udC1zaXplPSIyMDAiIGxldHRlci1zcGFjaW5nPSItNCIgZmlsbD0iI0ZGODAxNSI+R1JVQTwvdGV4dD4KPC9zdmc+Cg=='

/**
 * DEFINIR NOVA SENHA — tecgruas control
 *
 * Criado em 26/11/2026 para fechar um buraco real: o e-mail de recuperação
 * mandava o usuário para `/` (a home) já com sessão de recuperação aberta, e
 * não existia nenhuma tela onde ele digitasse a senha nova. O link era, na
 * prática, um beco sem saída — a senha nunca mudava.
 *
 * Como o Supabase funciona aqui: o link do e-mail volta com `type=recovery` e
 * abre uma sessão temporária. `updateUser({ password })` troca a senha dessa
 * sessão. Depois disso o usuário entra normalmente com a nova.
 *
 * Se o link estiver vencido, não há sessão de recuperação — a tela detecta isso
 * e orienta a pedir outro, em vez de deixar a pessoa tentando.
 */
export default function RedefinirSenha() {
  const navigate = useNavigate()

  const [senha, setSenha] = useState('')
  const [confirmacao, setConfirmacao] = useState('')
  const [mostrar, setMostrar] = useState(false)
  const [salvando, setSalvando] = useState(false)
  const [concluido, setConcluido] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [verificando, setVerificando] = useState(true)
  const [temSessao, setTemSessao] = useState(false)

  // O Supabase processa o hash da URL (#access_token=...&type=recovery) de
  // forma assíncrona. Por isso a checagem de sessão não pode ser síncrona.
  useEffect(() => {
    let vivo = true

    const checar = async () => {
      const { data } = await supabase.auth.getSession()
      if (!vivo) return
      setTemSessao(Boolean(data.session))
      setVerificando(false)
    }

    checar()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((evento, sessao) => {
      if (!vivo) return
      if (evento === 'PASSWORD_RECOVERY' || evento === 'SIGNED_IN') {
        if (sessao) setTemSessao(true)
        setVerificando(false)
      }
    })

    return () => {
      vivo = false
      subscription.unsubscribe()
    }
  }, [])

  const salvar = async (e: React.FormEvent) => {
    e.preventDefault()
    setErro(null)

    if (senha.length < 8) {
      setErro('A nova senha deve ter no mínimo 8 caracteres.')
      return
    }
    if (senha !== confirmacao) {
      setErro('As duas senhas digitadas não são iguais.')
      return
    }

    setSalvando(true)
    try {
      const { error } = await supabase.auth.updateUser({ password: senha })
      if (error) {
        const msg = String(error.message || '')
        if (/expired|invalid|session/i.test(msg)) {
          setErro('O link expirou. Peça um novo em "Esqueci minha senha".')
        } else if (/weak|password/i.test(msg)) {
          setErro('A senha não atende aos requisitos. Use pelo menos 8 caracteres.')
        } else {
          setErro(msg || 'Não foi possível salvar a nova senha.')
        }
        return
      }

      setConcluido(true)
      setTimeout(() => navigate('/login', { replace: true }), 2800)
    } catch (err: any) {
      setErro(err?.message || 'Não foi possível salvar a nova senha.')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#0B162F] bg-radial-[at_top] from-[#132651] via-[#0B162F] to-[#080F21] flex flex-col justify-center px-4 py-10">
      <div className="w-full max-w-md mx-auto">
        <div className="flex justify-center mb-5">
          <img src={logomarca} alt="tecgruas control" className="h-14 object-contain" />
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-white/10 overflow-hidden">
          <div className="bg-[#0E1B3B] text-white p-5 text-center border-b border-white/10">
            <h1 className="text-base font-black tracking-tight">Definir nova senha</h1>
            <p className="text-[11.5px] text-white/80 mt-1 leading-relaxed">
              Escolha uma senha nova para entrar no tecgruas control.
            </p>
          </div>

          <div className="p-5">
            {concluido ? (
              <div className="space-y-3 text-center py-3">
                <CheckCircle2 className="w-10 h-10 text-[#2A4C9D] mx-auto" />
                <div className="text-sm font-black text-[#142857]">Senha alterada</div>
                <p className="text-[12px] text-slate-600 leading-relaxed">
                  Estamos levando você para a tela de acesso…
                </p>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#142857] hover:underline"
                >
                  Entrar agora
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : verificando ? (
              <p className="text-[12px] text-slate-500 text-center py-6">
                Validando o link de recuperação…
              </p>
            ) : !temSessao ? (
              <div className="space-y-4">
                <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-[11.5px] text-amber-800 leading-relaxed">
                    Este link expirou ou já foi usado. Peça um novo na tela de acesso, em
                    <strong> Esqueci minha senha</strong>.
                  </p>
                </div>
                <Link
                  to="/login"
                  className="w-full h-11 bg-[#142857] hover:bg-[#112146] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  Voltar para o acesso
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <form onSubmit={salvar} className="space-y-4">
                {erro && (
                  <div className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 p-3">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <p className="text-[11.5px] text-rose-700 leading-relaxed">{erro}</p>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-[#142857] mb-1">
                    Nova senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type={mostrar ? 'text' : 'password'}
                      value={senha}
                      onChange={(e) => setSenha(e.target.value)}
                      required
                      autoComplete="new-password"
                      placeholder="Mínimo 8 caracteres"
                      className="w-full h-11 rounded-xl border border-slate-300 bg-white pl-9 pr-11 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#142857]/30 focus:border-[#142857]"
                    />
                    <button
                      type="button"
                      onClick={() => setMostrar((v) => !v)}
                      aria-label={mostrar ? 'Ocultar senha' : 'Mostrar senha'}
                      className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
                    >
                      {mostrar ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#142857] mb-1">
                    Repita a nova senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type={mostrar ? 'text' : 'password'}
                      value={confirmacao}
                      onChange={(e) => setConfirmacao(e.target.value)}
                      required
                      autoComplete="new-password"
                      placeholder="Digite novamente"
                      className="w-full h-11 rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#142857]/30 focus:border-[#142857]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={salvando}
                  className="w-full h-11 bg-[#142857] hover:bg-[#112146] disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  {salvando ? 'Salvando…' : 'Salvar nova senha'}
                  {!salvando && <ArrowRight className="w-4 h-4" />}
                </button>

                <div className="flex items-center gap-1.5 text-[10.5px] text-slate-500">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>O link de recuperação vale por tempo limitado e só uma vez.</span>
                </div>

                <Link
                  to="/login"
                  className="block text-center text-[11px] font-semibold text-[#142857] hover:underline"
                >
                  Voltar para o acesso
                </Link>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
