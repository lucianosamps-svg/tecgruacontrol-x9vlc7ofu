import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  Lock,
  Mail,
  User,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Eye,
  EyeOff,
  Building2,
  CheckCircle2,
  UserPlus,
  ChevronDown,
  Calculator,
} from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { ModalSolicitarAcesso } from '@/components/ModalSolicitarAcesso'
import { ROTA_ORCAMENTO_INTERNA } from '@/config/links'
import { marcarPularCapa } from '@/components/CapaBoasVindas'

const logomarca =
  'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNTAwIDMwMCIgd2lkdGg9IjE1MDAiIGhlaWdodD0iMzAwIj4KICA8dGl0bGU+dGVjZ3J1YXM8L3RpdGxlPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAsMjgpIHNjYWxlKDAuNDIpIj4KICAgIDxwYXRoIGQ9Ik0gNDkgNTg2IEwgMCA1ODYgTCAwIDUzOCBDIDAgNTEyIDAgNDkwIDEgNDkwIEMgMSA0OTAgMTMgNTAyIDI3IDUxNiBDIDQxIDUzMCA1MyA1NDIgNTQgNTQyIEMgNTUgNTQyIDY1IDU1MiA3NyA1NjMgQyA4OCA1NzUgOTggNTg1IDk4IDU4NSBDIDk4IDU4NiA3NiA1ODYgNDkgNTg2IFoiIGZpbGw9IiNGRjgwMTUiLz48cGF0aCBkPSJNIDM3NiA1ODYgTCAzMDggNTg2IEwgMjk5IDU3NiBDIDI5NCA1NzEgMjg5IDU2NiAyODggNTY2IEMgMjg4IDU2NiAyNzMgNTUyIDI1NiA1MzUgQyAyMzkgNTE4IDIyNSA1MDQgMjI0IDUwNCBDIDIyMyA1MDQgMjIwIDUwMiAyMTcgNDk5IEMgMjE0IDQ5NiAyMTIgNDkyIDIxMiA0OTIgQyAyMTIgNDkwIDIyNSA0OTAgMzI5IDQ5MCBMIDQ0NSA0OTAgTCA0NjUgNDcwIEMgNDc2IDQ1OSA0ODUgNDUwIDQ4NiA0NTAgQyA0ODcgNDUwIDUwMSA0MzYgNTE4IDQxOSBDIDUzNSA0MDIgNTQ5IDM4OCA1NTAgMzg4IEMgNTUxIDM4OCA1NjAgMzc5IDU3MSAzNjkgQyA1ODEgMzU4IDU5MCAzNDkgNTkwIDM0OSBDIDU5MCAzNDggNDU3IDM0OCAyOTUgMzQ4IEwgMCAzNDggTCAwIDMxNyBDIDAgMjkyIDAgMjg3IDEgMjg1IEMgMiAyODUgNCAyODQgNiAyODQgQyA4IDI4NCAxMCAyODQgMTAgMjgzIEMgMTAgMjgyIDEyIDI4MiAxNCAyODIgQyAxNiAyODIgMTggMjgyIDE4IDI4MSBDIDE4IDI4MCAyMCAyODAgMjIgMjgwIEMgMjQgMjgwIDI2IDI4MCAyNiAyNzkgQyAyNiAyNzggMjggMjc4IDMwIDI3OCBDIDMyIDI3OCAzNCAyNzggMzQgMjc3IEMgMzQgMjc2IDM2IDI3NiAzOSAyNzYgQyA0MiAyNzYgNDQgMjc2IDQ0IDI3NSBDIDQ0IDI3NCA0NiAyNzQgNDggMjc0IEMgNTAgMjc0IDUyIDI3NCA1MiAyNzMgQyA1MiAyNzIgNTQgMjcyIDU2IDI3MiBDIDU4IDI3MiA2MCAyNzIgNjAgMjcxIEMgNjAgMjcwIDYyIDI3MCA2NCAyNzAgQyA2NiAyNzAgNjggMjcwIDY4IDI2OSBDIDY4IDI2OCA3MCAyNjggNzIgMjY4IEMgNzQgMjY4IDc2IDI2OCA3NiAyNjcgQyA3NiAyNjYgNzggMjY2IDgwIDI2NiBDIDgyIDI2NiA4NCAyNjYgODQgMjY1IEMgODQgMjY0IDg2IDI2NCA4OCAyNjQgQyA5MCAyNjQgOTIgMjY0IDkyIDI2MyBDIDkyIDI2MiA5NCAyNjIgOTYgMjYyIEMgOTggMjYyIDEwMCAyNjIgMTAwIDI2MSBDIDEwMCAyNjAgMTAyIDI2MCAxMDUgMjYwIEMgMTA4IDI2MCAxMTAgMjYwIDExMCAyNTkgQyAxMTAgMjU4IDExMiAyNTggMTE0IDI1OCBDIDExNiAyNTggMTE4IDI1OCAxMTggMjU3IEMgMTE4IDI1NiAxMjAgMjU2IDEyMiAyNTYgQyAxMjQgMjU2IDEyNiAyNTYgMTI2IDI1NSBDIDEyNiAyNTQgMTI4IDI1NCAxMzAgMjU0IEMgMTMyIDI1NCAxMzQgMjU0IDEzNCAyNTMgQyAxMzQgMjUyIDEzNiAyNTIgMTM4IDI1MiBDIDE0MCAyNTIgMTQyIDI1MiAxNDIgMjUxIEMgMTQyIDI1MCAxNDQgMjUwIDE0NiAyNTAgQyAxNDggMjUwIDE1MCAyNTAgMTUwIDI0OSBDIDE1MCAyNDggMTUyIDI0OCAxNTUgMjQ4IEMgMTU4IDI0OCAxNjAgMjQ4IDE2MCAyNDcgQyAxNjAgMjQ2IDE2MiAyNDYgMTY0IDI0NiBDIDE2NiAyNDYgMTY4IDI0NiAxNjggMjQ1IEMgMTY4IDI0NCAxNzAgMjQ0IDE3MiAyNDQgQyAxNzQgMjQ0IDE3NiAyNDQgMTc2IDI0MyBDIDE3NiAyNDIgMTc4IDI0MiAxODAgMjQyIEMgMTgyIDI0MiAxODQgMjQyIDE4NCAyNDEgQyAxODQgMjQwIDE4NiAyNDAgMTg4IDI0MCBDIDE5MCAyNDAgMTkyIDI0MCAxOTIgMjM5IEMgMTkyIDIzOCAxOTQgMjM4IDE5NiAyMzggQyAxOTggMjM4IDIwMCAyMzggMjAwIDIzNyBDIDIwMCAyMzYgMjAyIDIzNiAyMDQgMjM2IEMgMjA2IDIzNiAyMDggMjM2IDIwOCAyMzUgQyAyMDggMjM0IDIxMCAyMzQgMjEzIDIzNCBDIDIxNiAyMzQgMjE4IDIzNCAyMTggMjMzIEMgMjE4IDIzMiAyMTkgMjMyIDIyMCAyMzIgQyAyMjIgMjMyIDIyMiAyMzMgMjIyIDI1OSBMIDIyMiAyODYgTCAyOTYgMjg2IEwgMzcwIDI4NiBMIDM3MCAyNDEgQyAzNzAgMTk3IDM3MCAxOTYgMzcyIDE5NiBDIDM3MyAxOTYgMzc0IDE5NiAzNzQgMTk1IEMgMzc0IDE5NCAzNzYgMTk0IDM3OCAxOTQgQyAzODAgMTk0IDM4MiAxOTQgMzgyIDE5MyBDIDM4MiAxOTIgMzg0IDE5MiAzODYgMTkyIEMgMzg4IDE5MiAzOTAgMTkyIDM5MCAxOTEgQyAzOTAgMTkwIDM5MiAxOTAgMzk0IDE5MCBDIDM5NiAxOTAgMzk4IDE5MCAzOTggMTg5IEMgMzk4IDE4OCA0MDAgMTg4IDQwMiAxODggQyA0MDQgMTg4IDQwNiAxODggNDA2IDE4NyBDIDQwNiAxODYgNDA4IDE4NiA0MTEgMTg2IEMgNDE0IDE4NiA0MTYgMTg2IDQxNiAxODUgQyA0MTYgMTg0IDQxOCAxODQgNDIwIDE4NCBDIDQyMiAxODQgNDI0IDE4NCA0MjQgMTgzIEMgNDI0IDE4MiA0MjYgMTgyIDQyOCAxODIgQyA0MzAgMTgyIDQzMiAxODIgNDMyIDE4MSBDIDQzMiAxODAgNDM0IDE4MCA0MzYgMTgwIEMgNDM4IDE4MCA0NDAgMTgwIDQ0MCAxNzkgQyA0NDAgMTc4IDQ0MiAxNzggNDQ0IDE3OCBDIDQ0NiAxNzggNDQ4IDE3OCA0NDggMTc3IEMgNDQ4IDE3NiA0NTAgMTc2IDQ1MiAxNzYgQyA0NTQgMTc2IDQ1NiAxNzYgNDU2IDE3NSBDIDQ1NiAxNzQgNDU4IDE3NCA0NjAgMTc0IEMgNDYyIDE3NCA0NjQgMTc0IDQ2NCAxNzMgQyA0NjQgMTcyIDQ2NiAxNzIgNDY4IDE3MiBDIDQ3MCAxNzIgNDcyIDE3MiA0NzIgMTcxIEMgNDcyIDE3MCA0NzQgMTcwIDQ3NyAxNzAgQyA0ODAgMTcwIDQ4MiAxNzAgNDgyIDE2OSBDIDQ4MiAxNjggNDg0IDE2OCA0ODYgMTY4IEMgNDg4IDE2OCA0OTAgMTY4IDQ5MCAxNjcgQyA0OTAgMTY2IDQ5MiAxNjYgNDk0IDE2NiBDIDQ5NiAxNjYgNDk4IDE2NiA0OTggMTY1IEMgNDk4IDE2NCA1MDAgMTY0IDUwMiAxNjQgQyA1MDQgMTY0IDUwNiAxNjQgNTA2IDE2MyBDIDUwNiAxNjIgNTA4IDE2MiA1MTAgMTYyIEMgNTEyIDE2MiA1MTQgMTYyIDUxNCAxNjEgQyA1MTQgMTYwIDUxNiAxNjAgNTE4IDE2MCBDIDUyMCAxNjAgNTIyIDE2MCA1MjIgMTU5IEMgNTIyIDE1OCA1MjQgMTU4IDUyNiAxNTggQyA1MjggMTU4IDUzMCAxNTggNTMwIDE1NyBDIDUzMCAxNTYgNTMyIDE1NiA1MzQgMTU2IEMgNTM2IDE1NiA1MzggMTU2IDUzOCAxNTUgQyA1MzggMTU0IDU0MCAxNTQgNTQzIDE1NCBDIDU0NiAxNTQgNTQ4IDE1NCA1NDggMTUzIEMgNTQ4IDE1MiA1NTAgMTUyIDU1MiAxNTIgQyA1NTQgMTUyIDU1NiAxNTIgNTU2IDE1MSBDIDU1NiAxNTAgNTU4IDE1MCA1NjAgMTUwIEMgNTYyIDE1MCA1NjQgMTUwIDU2NCAxNDkgQyA1NjQgMTQ4IDU2NiAxNDggNTY4IDE0OCBDIDU3MCAxNDggNTcyIDE0OCA1NzIgMTQ3IEMgNTcyIDE0NiA1NzQgMTQ2IDU3NiAxNDYgQyA1NzggMTQ2IDU4MCAxNDYgNTgwIDE0NSBDIDU4MCAxNDQgNTgyIDE0NCA1ODQgMTQ0IEMgNTg2IDE0NCA1ODggMTQ0IDU4OCAxNDMgQyA1ODggMTQyIDU4OSAxNDIgNTkwIDE0MiBDIDU5MiAxNDIgNTkyIDE0MyA1OTIgMzUzIEwgNTkyIDU2NCBMIDUxOCA1NjQgTCA0NDQgNTY0IEwgNDQ0IDU3NSBMIDQ0NCA1ODYgTCAzNzYgNTg2IFoiIGZpbGw9IiNGRjgwMTUiLz48cGF0aCBkPSJNIDMgMTQyIEwgMCAxNDIgTCAwIDcxIEwgMCAwIEwgMjkyIDAgQyA0ODYgMCA1ODQgMCA1ODQgMSBDIDU4NCAyIDU4MiAyIDU4MCAyIEMgNTc4IDIgNTc2IDIgNTc2IDMgQyA1NzYgNCA1NzQgNCA1NzIgNCBDIDU3MCA0IDU2OCA0IDU2OCA1IEMgNTY4IDYgNTY2IDYgNTY0IDYgQyA1NjIgNiA1NjAgNiA1NjAgNyBDIDU2MCA4IDU1OCA4IDU1NiA4IEMgNTU0IDggNTUyIDggNTUyIDkgQyA1NTIgMTAgNTUwIDEwIDU0NyAxMCBDIDU0NCAxMCA1NDIgMTAgNTQyIDExIEMgNTQyIDEyIDU0MCAxMiA1MzggMTIgQyA1MzYgMTIgNTM0IDEyIDUzNCAxMyBDIDUzNCAxNCA1MzIgMTQgNTMwIDE0IEMgNTI4IDE0IDUyNiAxNCA1MjYgMTUgQyA1MjYgMTYgNTI0IDE2IDUyMiAxNiBDIDUyMCAxNiA1MTggMTYgNTE4IDE3IEMgNTE4IDE4IDUxNiAxOCA1MTQgMTggQyA1MTIgMTggNTEwIDE4IDUxMCAxOSBDIDUxMCAyMCA1MDggMjAgNTA2IDIwIEMgNTA0IDIwIDUwMiAyMCA1MDIgMjEgQyA1MDIgMjIgNTAwIDIyIDQ5OCAyMiBDIDQ5NiAyMiA0OTQgMjIgNDk0IDIzIEMgNDk0IDI0IDQ5MiAyNCA0OTAgMjQgQyA0ODggMjQgNDg2IDI0IDQ4NiAyNSBDIDQ4NiAyNiA0ODQgMjYgNDgxIDI2IEMgNDc4IDI2IDQ3NiAyNiA0NzYgMjcgQyA0NzYgMjggNDc0IDI4IDQ3MiAyOCBDIDQ3MCAyOCA0NjggMjggNDY4IDI5IEMgNDY4IDMwIDQ2NiAzMCA0NjQgMzAgQyA0NjIgMzAgNDYwIDMwIDQ2MCAzMSBDIDQ2MCAzMiA0NTggMzIgNDU2IDMyIEMgNDU0IDMyIDQ1MiAzMiA0NTIgMzMgQyA0NTIgMzQgNDUwIDM0IDQ0OCAzNCBDIDQ0NiAzNCA0NDQgMzQgNDQ0IDM1IEMgNDQ0IDM2IDQ0MiAzNiA0NDAgMzYgQyA0MzggMzYgNDM2IDM2IDQzNiAzNyBDIDQzNiAzOCA0MzQgMzggNDMyIDM4IEMgNDMwIDM4IDQyOCAzOCA0MjggMzkgQyA0MjggNDAgNDI2IDQwIDQyNCA0MCBDIDQyMiA0MCA0MjAgNDAgNDIwIDQxIEMgNDIwIDQyIDQxOCA0MiA0MTUgNDIgQyA0MTIgNDIgNDEwIDQyIDQxMCA0MyBDIDQxMCA0NCA0MDggNDQgNDA2IDQ0IEMgNDA0IDQ0IDQwMiA0NCA0MDIgNDUgQyA0MDIgNDYgNDAwIDQ2IDM5OCA0NiBDIDM5NiA0NiAzOTQgNDYgMzk0IDQ3IEMgMzk0IDQ4IDM5MiA0OCAzOTAgNDggQyAzODggNDggMzg2IDQ4IDM4NiA0OSBDIDM4NiA1MCAzODQgNTAgMzgyIDUwIEMgMzgwIDUwIDM3OCA1MCAzNzggNTEgQyAzNzggNTIgMzc2IDUyIDM3NCA1MiBDIDM3MiA1MiAzNzAgNTIgMzcwIDUzIEMgMzcwIDU0IDM2OCA1NCAzNjYgNTQgQyAzNjQgNTQgMzYyIDU0IDM2MiA1NSBDIDM2MiA1NiAzNjAgNTYgMzU3IDU2IEMgMzU0IDU2IDM1MiA1NiAzNTIgNTcgQyAzNTIgNTggMzUwIDU4IDM0OCA1OCBDIDM0NiA1OCAzNDQgNTggMzQ0IDU5IEMgMzQ0IDYwIDM0MiA2MCAzNDAgNjAgQyAzMzggNjAgMzM2IDYwIDMzNiA2MSBDIDMzNiA2MiAzMzQgNjIgMzMyIDYyIEMgMzMwIDYyIDMyOCA2MiAzMjggNjMgQyAzMjggNjQgMzI2IDY0IDMyNCA2NCBDIDMyMiA2NCAzMjAgNjQgMzIwIDY1IEMgMzIwIDY2IDMxOCA2NiAzMTYgNjYgQyAzMTQgNjYgMzEyIDY2IDMxMiA2NyBDIDMxMiA2OCAzMTAgNjggMzA4IDY4IEMgMzA2IDY4IDMwNCA2OCAzMDQgNjkgQyAzMDQgNzAgMzAyIDcwIDMwMCA3MCBDIDI5OCA3MCAyOTYgNzAgMjk2IDcxIEMgMjk2IDcyIDI5NCA3MiAyOTEgNzIgQyAyODggNzIgMjg2IDcyIDI4NiA3MyBDIDI4NiA3NCAyODQgNzQgMjgyIDc0IEMgMjgwIDc0IDI3OCA3NCAyNzggNzUgQyAyNzggNzYgMjc2IDc2IDI3NCA3NiBDIDI3MiA3NiAyNzAgNzYgMjcwIDc3IEMgMjcwIDc4IDI2OCA3OCAyNjYgNzggQyAyNjQgNzggMjYyIDc4IDI2MiA3OSBDIDI2MiA4MCAyNjAgODAgMjU4IDgwIEMgMjU2IDgwIDI1NCA4MCAyNTQgODEgQyAyNTQgODIgMjUyIDgyIDI1MCA4MiBDIDI0OCA4MiAyNDYgODIgMjQ2IDgzIEMgMjQ2IDg0IDI0NCA4NCAyNDIgODQgQyAyNDAgODQgMjM4IDg0IDIzOCA4NSBDIDIzOCA4NiAyMzYgODYgMjM0IDg2IEMgMjMyIDg2IDIzMCA4NiAyMzAgODcgQyAyMzAgODggMjI4IDg4IDIyNSA4OCBDIDIyMiA4OCAyMjAgODggMjIwIDg5IEMgMjIwIDkwIDIxOCA5MCAyMTYgOTAgQyAyMTQgOTAgMjEyIDkwIDIxMiA5MSBDIDIxMiA5MiAyMTAgOTIgMjA4IDkyIEMgMjA2IDkyIDIwNCA5MiAyMDQgOTMgQyAyMDQgOTQgMjAyIDk0IDIwMCA5NCBDIDE5OCA5NCAxOTYgOTQgMTk2IDk1IEMgMTk2IDk2IDE5NCA5NiAxOTIgOTYgQyAxOTAgOTYgMTg4IDk2IDE4OCA5NyBDIDE4OCA5OCAxODYgOTggMTg0IDk4IEMgMTgyIDk4IDE4MCA5OCAxODAgOTkgQyAxODAgMTAwIDE3OCAxMDAgMTc2IDEwMCBDIDE3NCAxMDAgMTcyIDEwMCAxNzIgMTAxIEMgMTcyIDEwMiAxNzAgMTAyIDE2OCAxMDIgQyAxNjYgMTAyIDE2NCAxMDIgMTY0IDEwMyBDIDE2NCAxMDQgMTYyIDEwNCAxNTkgMTA0IEMgMTU2IDEwNCAxNTQgMTA0IDE1NCAxMDUgQyAxNTQgMTA2IDE1MyAxMDYgMTUxIDEwNiBDIDE0OSAxMDYgMTQ4IDEwNiAxNDggMTA3IEMgMTQ4IDEwOCAxNDYgMTA4IDE0MyAxMDggQyAxNDAgMTA4IDEzOCAxMDggMTM4IDEwOSBDIDEzOCAxMTAgMTM2IDExMCAxMzQgMTEwIEMgMTMyIDExMCAxMzAgMTEwIDEzMCAxMTEgQyAxMzAgMTEyIDEyOCAxMTIgMTI2IDExMiBDIDEyNCAxMTIgMTIyIDExMiAxMjIgMTEzIEMgMTIyIDExNCAxMjAgMTE0IDExOCAxMTQgQyAxMTYgMTE0IDExNCAxMTQgMTE0IDExNSBDIDExNCAxMTYgMTEyIDExNiAxMTAgMTE2IEMgMTA4IDExNiAxMDYgMTE2IDEwNiAxMTcgQyAxMDYgMTE4IDEwNCAxMTggMTAyIDExOCBDIDEwMCAxMTggOTggMTE4IDk4IDExOSBDIDk4IDEyMCA5NiAxMjAgOTQgMTIwIEMgOTIgMTIwIDkwIDEyMCA5MCAxMjEgQyA5MCAxMjIgODggMTIyIDg2IDEyMiBDIDg0IDEyMiA4MiAxMjIgODIgMTIzIEMgODIgMTI0IDgwIDEyNCA3NyAxMjQgQyA3NCAxMjQgNzIgMTI0IDcyIDEyNSBDIDcyIDEyNiA3MCAxMjYgNjggMTI2IEMgNjYgMTI2IDY0IDEyNiA2NCAxMjcgQyA2NCAxMjggNjIgMTI4IDYwIDEyOCBDIDU4IDEyOCA1NiAxMjggNTYgMTI5IEMgNTYgMTMwIDU0IDEzMCA1MiAxMzAgQyA1MCAxMzAgNDggMTMwIDQ4IDEzMSBDIDQ4IDEzMiA0NiAxMzIgNDQgMTMyIEMgNDIgMTMyIDQwIDEzMiA0MCAxMzMgQyA0MCAxMzQgMzggMTM0IDM1IDEzNCBDIDMyIDEzNCAzMCAxMzQgMzAgMTM1IEMgMzAgMTM2IDI4IDEzNiAyNiAxMzYgQyAyNCAxMzYgMjIgMTM2IDIyIDEzNyBDIDIyIDEzOCAyMCAxMzggMTggMTM4IEMgMTYgMTM4IDE0IDEzOCAxNCAxMzkgQyAxNCAxNDAgMTIgMTQwIDEwIDE0MCBDIDggMTQwIDYgMTQwIDYgMTQxIEMgNiAxNDIgNSAxNDIgMyAxNDIgWiIgZmlsbD0iI0ZGODAxNSIvPgogIDwvZz4KICA8dGV4dCB4PSIzMDAiIHk9IjIxMiIgZm9udC1mYW1pbHk9IkJydXRhbE1pbGsgTm8yLCBNb250c2VycmF0LCBBcmlhbCBCbGFjaywgc2Fucy1zZXJpZiIKICAgICAgICBmb250LXdlaWdodD0iODAwIiBmb250LXNpemU9IjIwMCIgbGV0dGVyLXNwYWNpbmc9Ii00IiBmaWxsPSIjRkZGRkZGIj5URUM8L3RleHQ+CiAgPHRleHQgeD0iNzE4IiB5PSIyMTIiIGZvbnQtZmFtaWx5PSJCcnV0YWxNaWxrIE5vMiwgTW9udHNlcnJhdCwgQXJpYWwgQmxhY2ssIHNhbnMtc2VyaWYiCiAgICAgICAgZm9udC13ZWlnaHQ9IjgwMCIgZm9udC1zaXplPSIyMDAiIGxldHRlci1zcGFjaW5nPSItNCIgZmlsbD0iI0ZGODAxNSI+R1JVQTwvdGV4dD4KPC9zdmc+Cg=='
import { APP_VERSION } from '@/config/version'

export default function Login() {
  const navigate = useNavigate()
  const {
    signIn,
    signUp,
    hasAnyUser,
    loading: authLoading,
    resetPasswordForEmail,
    resendConfirmationEmail,
    isLadoCliente,
  } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [modalSolicitarAcessoOpen, setModalSolicitarAcessoOpen] = useState(false)
  const [beneficiosAbertos, setBeneficiosAbertos] = useState(false)

  // Mensagem de expiração de sessão passada via sessionStorage
  React.useEffect(() => {
    try {
      const msg = sessionStorage.getItem('tecgruas_session_expired_message')
      if (msg) {
        setErrorMessage(msg)
        toast.error(msg, {
          description: 'Sua autenticação não está mais ativa. Informe suas credenciais.',
          duration: 6000,
        })
        sessionStorage.removeItem('tecgruas_session_expired_message')
      }
    } catch {
      // ignora se sessionStorage indisponível
    }
  }, [])

  // Modos alternativos: Login normal, Esqueci minha senha, Reenviar confirmação
  const [modoAuth, setModoAuth] = useState<'login' | 'esqueci' | 'reenviar'>('login')
  const [solicitandoReset, setSolicitandoReset] = useState(false)

  // Modo bootstrap: se não houver nenhum usuário cadastrado no sistema
  const isBootstrapMode = hasAnyUser === false
  const [nomeAdmin, setNomeAdmin] = useState('')
  const [concordaTermosBootstrap, setConcordaTermosBootstrap] = useState(false)

  // Ação para Solicitar Orçamento:
  // Abre o wizard nativo definitivo de orçamento (/solicitar-acesso)
  const handleIrParaOrcamento = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    try {
      navigate(ROTA_ORCAMENTO_INTERNA)
    } catch {
      window.location.assign(ROTA_ORCAMENTO_INTERNA)
    }
  }

  // Handler para redefinição de senha
  const handleEsqueciSenha = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    if (!email.trim()) {
      setErrorMessage('Informe seu e-mail para receber as instruções de recuperação.')
      return
    }

    setSolicitandoReset(true)
    try {
      const { error } = await resetPasswordForEmail(email.trim())
      if (error) {
        const msgOriginal = String(error.message || '')
        const msgLower = msgOriginal.toLowerCase()
        if (msgLower.includes('rate limit') || msgLower.includes('429')) {
          setErrorMessage(
            'Limite de envio temporário atingido no serviço de e-mail. Aguarde alguns minutos e tente novamente.',
          )
        } else if (msgLower.includes('redirect')) {
          setErrorMessage(
            'O servidor de acesso não está aceitando o endereço de retorno do link. Avise o suporte tecgruas — nada foi enviado.',
          )
        } else if (msgLower.includes('failed to fetch') || msgLower.includes('network')) {
          setErrorMessage(
            'Não foi possível conectar ao servidor de acesso. Verifique sua internet e tente novamente — nada foi enviado.',
          )
        } else {
          setErrorMessage(
            msgOriginal
              ? `Não foi possível enviar o e-mail de recuperação: ${msgOriginal}`
              : 'Não foi possível enviar o e-mail de recuperação. Tente novamente e, se persistir, fale com o suporte.',
          )
        }
        console.error('[login] Erro ao solicitar redefinição de senha:', error)
      } else {
        setSuccessMessage(
          'Pedido de recuperação registrado. Se este e-mail estiver cadastrado no tecgruas control, o link para definir a nova senha chega em alguns minutos — verifique também a caixa de spam.',
        )
        toast.success('Pedido de recuperação registrado!', {
          description: 'Se o e-mail estiver cadastrado, o link chega em alguns minutos.',
        })
      }
    } catch (err: any) {
      console.error('[login] Exceção ao solicitar redefinição de senha:', err)
      setErrorMessage(
        'Não foi possível enviar o e-mail de recuperação agora. Verifique sua internet e tente novamente; se persistir, fale com o suporte tecgruas.',
      )
    } finally {
      setSolicitandoReset(false)
    }
  }

  // Handler para reenvio de confirmação de cadastro
  const handleReenviarConfirmacao = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    if (!email.trim()) {
      setErrorMessage('Informe seu e-mail para reenviar a confirmação.')
      return
    }

    setSolicitandoReset(true)
    try {
      const { error } = await resendConfirmationEmail(email.trim())
      if (error) {
        const msg = (error.message || '').toLowerCase()
        if (msg.includes('rate limit') || msg.includes('429')) {
          setErrorMessage(
            'Limite de envio temporário atingido no serviço de e-mail. Por favor, aguarde alguns minutos antes de solicitar um novo link.',
          )
        } else {
          setErrorMessage(error.message || 'Erro ao reenviar confirmação.')
        }
      } else {
        setSuccessMessage(
          'Novo e-mail de confirmação enviado! Acesse o link recebido para ativar sua conta no tecgruas control.',
        )
        toast.success('Confirmação reenviada com sucesso!')
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Erro ao reenviar e-mail de confirmação.')
    } finally {
      setSolicitandoReset(false)
    }
  }

  // Pós-login: marca a capa de boas-vindas como já vista para este usuário e
  // navega para "/" — que, com a capa pulada, renderiza direto o painel do perfil
  // (Correção: antes o usuário logava e ficava preso na CapaBoasVindas em "/").
  const irDiretoParaOPainel = (userId?: string) => {
    try {
      if (userId) {
        marcarPularCapa(userId, true)
      }
    } catch {
      // localStorage indisponível: segue o fluxo normal
    }
    navigate('/', { replace: true })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    if (!email.trim() || !password) {
      setErrorMessage('Informe seu e-mail e sua senha.')
      return
    }

    if (password.length < 6) {
      setErrorMessage('A senha deve ter no mínimo 6 caracteres.')
      return
    }

    if (isBootstrapMode && !concordaTermosBootstrap) {
      setErrorMessage(
        'Você deve ler e aceitar os Termos de Uso e a Política de Privacidade para criar a conta de Administrador.',
      )
      return
    }

    setSubmitting(true)

    try {
      if (isBootstrapMode) {
        // Criar o primeiro usuário (Bootstrap Admin)
        const { error, data } = await signUp(
          email.trim(),
          password,
          nomeAdmin.trim() || 'Administrador tecgruas',
          'admin',
        )

        if (error) {
          console.error('Erro no bootstrap admin:', error)
          setErrorMessage(
            error.message.includes('already registered')
              ? 'Este e-mail já foi registrado. Tente entrar.'
              : error.message || 'Falha ao criar o administrador inicial.',
          )
        } else {
          toast.success('Administrador inicial criado com sucesso!', {
            description: 'Bem-vindo ao tecgruas control como Administrador.',
          })
          // Se a sessão já foi iniciada pelo Supabase
          if (data?.session) {
            irDiretoParaOPainel(data.user?.id)
          } else {
            // Tenta logar em seguida caso o Supabase não devolva sessão imediata
            const loginRes = await signIn(email.trim(), password)
            if (!loginRes.error) {
              irDiretoParaOPainel(loginRes.data?.user?.id)
            }
          }
        }
      } else {
        // Fluxo de login padrão
        const { error, data } = await signIn(email.trim(), password)
        if (error) {
          console.error('Erro ao autenticar:', error)
          if (
            error.message.includes('Invalid login credentials') ||
            error.message.includes('invalid_grant')
          ) {
            setErrorMessage('E-mail ou senha incorretos. Verifique suas credenciais.')
          } else if (error.message.includes('Email not confirmed')) {
            setErrorMessage('E-mail ainda não confirmado. Verifique sua caixa de entrada.')
          } else {
            setErrorMessage(error.message || 'Erro ao realizar login.')
          }
        } else {
          toast.success('Login realizado com sucesso!')
          irDiretoParaOPainel(data?.user?.id)
        }
      }
    } catch (err: any) {
      console.error('Erro inesperado no login:', err)
      setErrorMessage('Ocorreu um erro inesperado ao conectar ao servidor.')
    } finally {
      setSubmitting(false)
    }
  }

  const rolarParaSolicitacao = () => {
    const el = document.getElementById('secao-solicitar-acesso-login')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const rolarParaFormulario = () => {
    const el = document.getElementById('card-login-formulario')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    const inputEmail = document.getElementById('login-input-email')
    if (inputEmail) {
      setTimeout(() => {
        inputEmail.focus()
      }, 350)
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#0B162F] bg-radial-[at_top] from-[#132651] via-[#0B162F] to-[#080F21] flex flex-col justify-between items-center text-[#15203A] font-sans antialiased selection:bg-[#FF9742]/30 overflow-x-hidden">
      {/* Background Decorativo sutil */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#1D3A7E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#FF9742]/15 blur-3xl" />
      </div>

      {/* Cabeçalho Superior da tela /login: concentra identidade, tagline, links legais e botão de acesso */}
      <header className="relative z-20 w-full bg-[#080F21]/90 backdrop-blur-md border-b border-white/10 px-3 sm:px-6 py-3 sm:py-3.5 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-4 text-xs text-white/80">
          {/* Identidade tecgruas control + Tagline institucional */}
          <div className="text-center md:text-left min-w-0">
            <p className="font-bold text-white text-xs sm:text-sm tracking-tight flex items-center justify-center md:justify-start gap-1.5">
              <span>© {new Date().getFullYear()} tecgruas control</span>
            </p>
            <p className="text-[10px] sm:text-[11px] text-white/60 leading-tight mt-0.5 truncate max-w-xl">
              Gestão de Frota, Gruas e Elevadores de Cremalheira
            </p>
          </div>

          {/* Links legais institucionais */}
          <nav
            aria-label="Links institucionais e legais"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-semibold text-white/75"
          >
            <Link
              to="/privacidade"
              className="text-white/80 hover:text-[#FF9742] hover:underline transition-colors py-0.5 px-1 rounded"
            >
              Privacidade
            </Link>
            <span className="text-white/30 select-none">•</span>
            <Link
              to="/termos?modo=leitura"
              className="text-white/80 hover:text-[#FF9742] hover:underline transition-colors py-0.5 px-1 rounded"
            >
              Termos de Uso
            </Link>
            <span className="text-white/30 select-none">•</span>
            <Link
              to="/lgpd"
              className="text-white/80 hover:text-[#FF9742] hover:underline transition-colors py-0.5 px-1 rounded"
            >
              LGPD
            </Link>
            <span className="text-white/30 select-none">•</span>
            <Link
              to="/direitos-autorais"
              className="text-white/80 hover:text-[#FF9742] hover:underline transition-colors py-0.5 px-1 rounded"
            >
              Direitos Autorais
            </Link>
          </nav>

          {/* Botão Entrar no Sistema -> scroll suave / foco no formulário */}
          <div className="flex items-center shrink-0">
            <Button
              type="button"
              onClick={rolarParaFormulario}
              size="sm"
              className="bg-white/15 hover:bg-white/25 active:bg-white/30 text-white border border-white/20 font-bold text-xs h-8 sm:h-8.5 px-3.5 sm:px-4 rounded-xl shadow-md gap-1.5 transition-all hover:scale-[1.02]"
            >
              <span>Entrar no Sistema</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Conteúdo Central: Card do Formulário */}
      <main className="relative z-10 w-full max-w-md mx-auto px-3 py-6 sm:py-8 my-auto">
        {/* Card Principal */}
        <div
          id="card-login-formulario"
          className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden w-full scroll-mt-20"
        >
          {/* Topo Brand tecgruas com Logomarca Oficial em Capa Harmonizada */}
          <div className="bg-[#0E1B3B] text-white p-3.5 sm:p-6 text-center relative overflow-hidden border-b border-white/10">
            {/* Padrão de brilho sutil */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Bloco de Capa da Logomarca Oficial com cantos arredondados e sombra */}
              <div className="relative mb-1.5 sm:mb-2.5 flex items-center justify-center p-1 rounded-2xl bg-[#0D1935] ring-1 ring-white/15 shadow-xl transition-transform hover:scale-[1.02] max-w-[190px] sm:max-w-[240px]">
                <img
                  src={logomarca}
                  alt="tecgruas control - Gestão de Gruas e Elevadores"
                  className="w-32 sm:w-48 h-auto object-contain rounded-xl max-h-24 sm:max-h-36 drop-shadow-md select-none"
                  loading="eager"
                />
              </div>

              <p className="text-[11px] sm:text-xs text-white/85 font-medium max-w-sm leading-relaxed px-1">
                Gestão de frota, gruas e elevadores de cremalheira. Rastreabilidade, controles,
                diagnóstico de risco e implantação de POPs.
              </p>
            </div>
          </div>

          {/* Banner de Modo Primeiro Acesso (Bootstrap) */}
          {isBootstrapMode && (
            <div className="bg-amber-50 border-b border-amber-200/80 px-4 sm:px-6 py-3 sm:py-3.5 flex items-start gap-2.5 sm:gap-3">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4 text-[#FF9742]" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-amber-900">Primeiro Acesso ao Sistema</p>
                <p className="text-amber-800/90 text-[11px] leading-snug mt-0.5">
                  Nenhum usuário cadastrado ainda. A primeira conta criada terá automaticamente
                  papel de <strong>Administrador Geral</strong>.
                </p>
              </div>
            </div>
          )}

          {/* Formulário de Autenticação */}
          <div className="p-4 sm:p-7 md:p-8">
            <div className="mb-4 sm:mb-5">
              <h2 className="text-lg font-bold text-slate-900">
                {isBootstrapMode
                  ? 'Criar Conta de Administrador'
                  : modoAuth === 'esqueci'
                    ? 'Redefinir Senha de Acesso'
                    : modoAuth === 'reenviar'
                      ? 'Reenviar E-mail de Confirmação'
                      : 'Entrar'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isBootstrapMode
                  ? 'Defina o e-mail e senha para configurar a conta mestre da sua empresa.'
                  : modoAuth === 'esqueci'
                    ? 'Enviaremos um link seguro para o seu e-mail para cadastrar uma nova senha.'
                    : modoAuth === 'reenviar'
                      ? 'Não recebeu o e-mail de ativação? Reenvie o link com o modelo oficial tecgruas.'
                      : 'E-mail cadastrado pela administração'}
              </p>
            </div>

            {/* Faixa compacta/colapsável de benefícios do tecgruas (não empurra o formulário) */}
            {modoAuth === 'login' && !isBootstrapMode && (
              <div className="mb-4 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden text-xs transition-all">
                <button
                  type="button"
                  onClick={() => setBeneficiosAbertos((v) => !v)}
                  className="w-full p-2.5 flex items-center justify-between text-left hover:bg-slate-100/60 transition-colors"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#142857] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#FF9742]" />
                    <span>O que você faz no tecgruas</span>
                  </span>
                  <span className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                    <span>{beneficiosAbertos ? 'Ocultar' : 'Conhecer'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#142857] transition-transform duration-200 ${
                        beneficiosAbertos ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>
                {beneficiosAbertos && (
                  <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-slate-200/60 bg-white/70 text-slate-700 animate-fade-in">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#142857] shrink-0 mt-0.5" />
                      <span>Ficha técnica e histórico completo por equipamento</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF9742] shrink-0 mt-0.5" />
                      <span>Registros offline em campo (funciona mesmo sem internet)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2A4C9D] shrink-0 mt-0.5" />
                      <span>Apoio à rastreabilidade com ART, laudo e organização NR-18/35</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {errorMessage && (
              <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 animate-shake">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium leading-relaxed">{errorMessage}</p>
                  {errorMessage.includes('não confirmado') && (
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage(null)
                        setModoAuth('reenviar')
                      }}
                      className="text-xs font-bold underline text-[#142857] hover:text-[#FF9742] block"
                    >
                      Clique aqui para reenviar e-mail de confirmação
                    </button>
                  )}
                </div>
              </div>
            )}

            {successMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-medium leading-relaxed">{successMessage}</span>
              </div>
            )}

            {modoAuth === 'esqueci' ? (
              /* FORMULÁRIO DE ESQUECI MINHA SENHA */
              <form onSubmit={handleEsqueciSenha} className="space-y-4">
                <div>
                  <Label className="text-xs font-semibold text-slate-700">
                    E-mail Cadastrado *
                  </Label>
                  <div className="relative mt-1">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      id="login-input-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu.email@tecgruas.com.br"
                      className="pl-9 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={solicitandoReset}
                  className="w-full h-11 bg-[#142857] hover:bg-[#112146] text-white font-bold text-xs rounded-xl shadow-md transition-all hover:shadow-lg mt-2 flex items-center justify-center gap-2"
                >
                  {solicitandoReset ? (
                    <span>Enviando link...</span>
                  ) : (
                    <>
                      <span>Enviar Link de Recuperação</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setModoAuth('login')
                      setErrorMessage(null)
                      setSuccessMessage(null)
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-[#142857] transition-colors"
                  >
                    &larr; Voltar para o Login
                  </button>
                </div>
              </form>
            ) : modoAuth === 'reenviar' ? (
              /* FORMULÁRIO DE REENVIAR CONFIRMAÇÃO */
              <form onSubmit={handleReenviarConfirmacao} className="space-y-4">
                <div>
                  <Label className="text-xs font-semibold text-slate-700">
                    E-mail de Cadastro *
                  </Label>
                  <div className="relative mt-1">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu.email@tecgruas.com.br"
                      className="pl-9 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={solicitandoReset}
                  className="w-full h-11 bg-[#FF9742] hover:bg-[#E68231] text-white font-bold text-xs rounded-xl shadow-md transition-all hover:shadow-lg mt-2 flex items-center justify-center gap-2"
                >
                  {solicitandoReset ? (
                    <span>Reenviando confirmação...</span>
                  ) : (
                    <>
                      <span>Reenviar E-mail de Confirmação</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setModoAuth('login')
                      setErrorMessage(null)
                      setSuccessMessage(null)
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-[#142857] transition-colors"
                  >
                    &larr; Voltar para o Login
                  </button>
                </div>
              </form>
            ) : (
              /* FORMULÁRIO PADRÃO DE LOGIN OU BOOTSTRAP */
              <form onSubmit={handleSubmit} className="space-y-4">
                {isBootstrapMode && (
                  <div>
                    <Label className="text-xs font-semibold text-slate-700">Nome Completo *</Label>
                    <div className="relative mt-1">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <Input
                        type="text"
                        required
                        value={nomeAdmin}
                        onChange={(e) => setNomeAdmin(e.target.value)}
                        placeholder="Ex: Carlos Mota (Gestor Geral)"
                        className="pl-9 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <Label className="text-xs font-semibold text-slate-700">E-mail de Acesso *</Label>
                  <div className="relative mt-1">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu.email@tecgruas.com.br"
                      className="pl-9 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold text-slate-700">Senha *</Label>
                    {!isBootstrapMode && (
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMessage(null)
                          setSuccessMessage(null)
                          setModoAuth('esqueci')
                        }}
                        className="text-[11px] font-semibold text-[#142857] hover:text-[#FF9742] hover:underline transition-colors"
                      >
                        Esqueci minha senha
                      </button>
                    )}
                    {isBootstrapMode && (
                      <span className="text-[11px] text-slate-400">mínimo 6 caracteres</span>
                    )}
                  </div>
                  <div className="relative mt-1">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="pl-9 pr-10 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      autoComplete={isBootstrapMode ? 'new-password' : 'current-password'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Checkbox obrigatório no cadastro / primeiro acesso (bootstrap) */}
                {isBootstrapMode && (
                  <div className="pt-1 pb-1">
                    <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100/60 transition-colors">
                      <input
                        type="checkbox"
                        checked={concordaTermosBootstrap}
                        onChange={(e) => setConcordaTermosBootstrap(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#142857] focus:ring-[#142857] cursor-pointer shrink-0"
                        required
                      />
                      <span className="text-xs text-slate-700 leading-snug">
                        Li e concordo com os{' '}
                        <Link
                          to="/termos?modo=leitura"
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold text-[#142857] hover:underline inline-flex items-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Termos de Uso
                        </Link>{' '}
                        e a{' '}
                        <Link
                          to="/privacidade"
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold text-[#142857] hover:underline inline-flex items-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Política de Privacidade
                        </Link>{' '}
                        do tecgruas control (apoio à rastreabilidade NR-18/NR-35).
                      </span>
                    </label>
                  </div>
                )}

                {/* Botão Entrar e Botão Solicitar Orçamento */}
                <div className="mt-2 space-y-2">
                  <Button
                    type="submit"
                    disabled={submitting || authLoading}
                    className="w-full h-12 bg-[#142857] hover:bg-[#112146] text-white font-bold text-sm rounded-xl shadow-md transition-all hover:shadow-lg flex items-center justify-center gap-2 min-h-[48px]"
                  >
                    {submitting ? (
                      <span>Processando...</span>
                    ) : isBootstrapMode ? (
                      <>
                        <span>Criar Administrador & Acessar</span>
                        <Sparkles className="w-4 h-4 text-[#FF9742]" />
                      </>
                    ) : (
                      <>
                        <span>Entrar</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    onClick={handleIrParaOrcamento}
                    className="w-full h-12 bg-[#F48224] hover:bg-[#E07116] text-white font-black text-sm rounded-xl shadow-md transition-all hover:shadow-lg flex items-center justify-center gap-2 min-h-[48px] border-2 border-[#F48224] cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-white" />
                    <span>Solicitar Orçamento</span>
                    <ArrowRight className="w-4 h-4 text-white/80" />
                  </Button>
                </div>

                {!isBootstrapMode && (
                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage(null)
                        setSuccessMessage(null)
                        setModoAuth('reenviar')
                      }}
                      className="text-[11px] text-slate-500 hover:text-[#142857] transition-colors"
                    >
                      Não recebeu a confirmação de cadastro?{' '}
                      <span className="underline font-semibold text-[#142857]">Reenviar</span>
                    </button>
                  </div>
                )}
              </form>
            )}

            {/* Affordance visual de rolagem: sinaliza claramente que há mais conteúdo abaixo */}
            <div className="mt-4 pt-3 flex flex-col items-center justify-center text-center">
              <button
                type="button"
                onClick={rolarParaSolicitacao}
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#FF9742]/10 text-slate-600 hover:text-[#FF9742] text-[11px] font-bold transition-all border border-slate-200/70 hover:border-[#FF9742]/40"
              >
                <span>Ainda não tem acesso? Role para ver</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#FF9742] animate-bounce" />
              </button>
            </div>

            {/* Solicitação de Acesso ao App e Apoio Suporte */}
            <div
              id="secao-solicitar-acesso-login"
              className="mt-5 pt-4 border-t border-slate-100 space-y-2.5 scroll-mt-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-amber-50/80 border border-amber-300/80 text-xs shadow-sm ring-1 ring-amber-200/50">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#142857] flex items-center justify-center shrink-0 shadow-xs">
                    <UserPlus className="w-4 h-4 text-[#FF9742]" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-slate-900 block leading-tight">
                      Ainda não tem acesso?
                    </span>
                    <span className="text-[11px] text-slate-600 block mt-0.5">
                      Orçamentos, solicitações e liberação de equipe técnica.
                    </span>
                  </div>
                </div>

                <div className="flex items-center shrink-0">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setModalSolicitarAcessoOpen(true)}
                    className="w-full sm:w-auto h-9 sm:h-8 px-4 text-xs font-bold bg-[#FF9742] hover:bg-[#E68231] text-white shadow-sm shrink-0 gap-1.5"
                  >
                    <span>Solicitar Acesso</span>
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600">
                <div className="flex items-start gap-2">
                  <User className="w-3.5 h-3.5 text-[#142857] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-800">Dúvidas cadastrais?</span> Fale
                    com o Plantão tecgruas.
                  </div>
                </div>
                <a
                  href="mailto:suporte@tecgruas.com.br?subject=Solicita%C3%A7%C3%A3o%20de%20Acesso%20-%20tecgruas%20Control"
                  className="font-bold text-[#142857] hover:text-[#FF9742] hover:underline self-start sm:self-auto pl-5 sm:pl-0"
                >
                  Fale com o suporte &rarr;
                </a>
              </div>

              <div className="flex items-start gap-2 text-[11px] text-slate-500">
                <Building2 className="w-3.5 h-3.5 text-[#142857] shrink-0 mt-0.5" />
                <span className="break-words">
                  Apoio à rastreabilidade de cada serviço, ART e relatório técnico por responsável
                  habilitado conforme NR-18/NR-35.
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Rodapé da tela /login enxuto: apenas copyright (sem links ou botões duplicados) */}
      <footer className="relative z-10 w-full text-center text-xs text-slate-400/80 py-4 px-3 border-t border-white/5">
        <p>© {new Date().getFullYear()} tecgruas control</p>
      </footer>

      {/* Modal Público de Solicitação de Acesso ao App */}
      <ModalSolicitarAcesso
        open={modalSolicitarAcessoOpen}
        onOpenChange={setModalSolicitarAcessoOpen}
      />
    </div>
  )
}
