import React, { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  ArrowRight,
  Wifi,
  WifiOff,
  UserPlus,
  BookOpen,
  HelpCircle,
  Share2,
  Copy,
  Check,
  ExternalLink,
  Building2,
  HardHat,
  TrendingUp,
  FileText,
  Lock,
  Layers,
  Sparkles,
  Info,
  Calendar,
  CheckCircle2,
} from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { useOnboarding } from '@/context/OnboardingContext'
import { carregarBrandPorCliente, type BrandPortal } from '@/services/whitelabelService'
import { formatarPapelParaConvite, ModalConviteUsuario } from '@/components/ModalConviteUsuario'
import {
  ModalTutorialOrcamento,
  CHAVE_STORAGE_TUTORIAL_ORCAMENTO,
} from '@/components/ModalTutorialOrcamento'
import { APP_PUBLIC_URL } from '@/components/CompartilharAppCard'
import { DisclaimerConformidade } from '@/components/DisclaimerConformidade'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Calculator } from 'lucide-react'
import { toast } from 'sonner'
const logomarca =
  'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNTAwIDMwMCIgd2lkdGg9IjE1MDAiIGhlaWdodD0iMzAwIj4KICA8dGl0bGU+dGVjZ3J1YXM8L3RpdGxlPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAsMjgpIHNjYWxlKDAuNDIpIj4KICAgIDxwYXRoIGQ9Ik0gNDkgNTg2IEwgMCA1ODYgTCAwIDUzOCBDIDAgNTEyIDAgNDkwIDEgNDkwIEMgMSA0OTAgMTMgNTAyIDI3IDUxNiBDIDQxIDUzMCA1MyA1NDIgNTQgNTQyIEMgNTUgNTQyIDY1IDU1MiA3NyA1NjMgQyA4OCA1NzUgOTggNTg1IDk4IDU4NSBDIDk4IDU4NiA3NiA1ODYgNDkgNTg2IFoiIGZpbGw9IiNGRjgwMTUiLz48cGF0aCBkPSJNIDM3NiA1ODYgTCAzMDggNTg2IEwgMjk5IDU3NiBDIDI5NCA1NzEgMjg5IDU2NiAyODggNTY2IEMgMjg4IDU2NiAyNzMgNTUyIDI1NiA1MzUgQyAyMzkgNTE4IDIyNSA1MDQgMjI0IDUwNCBDIDIyMyA1MDQgMjIwIDUwMiAyMTcgNDk5IEMgMjE0IDQ5NiAyMTIgNDkyIDIxMiA0OTIgQyAyMTIgNDkwIDIyNSA0OTAgMzI5IDQ5MCBMIDQ0NSA0OTAgTCA0NjUgNDcwIEMgNDc2IDQ1OSA0ODUgNDUwIDQ4NiA0NTAgQyA0ODcgNDUwIDUwMSA0MzYgNTE4IDQxOSBDIDUzNSA0MDIgNTQ5IDM4OCA1NTAgMzg4IEMgNTUxIDM4OCA1NjAgMzc5IDU3MSAzNjkgQyA1ODEgMzU4IDU5MCAzNDkgNTkwIDM0OSBDIDU5MCAzNDggNDU3IDM0OCAyOTUgMzQ4IEwgMCAzNDggTCAwIDMxNyBDIDAgMjkyIDAgMjg3IDEgMjg1IEMgMiAyODUgNCAyODQgNiAyODQgQyA4IDI4NCAxMCAyODQgMTAgMjgzIEMgMTAgMjgyIDEyIDI4MiAxNCAyODIgQyAxNiAyODIgMTggMjgyIDE4IDI4MSBDIDE4IDI4MCAyMCAyODAgMjIgMjgwIEMgMjQgMjgwIDI2IDI4MCAyNiAyNzkgQyAyNiAyNzggMjggMjc4IDMwIDI3OCBDIDMyIDI3OCAzNCAyNzggMzQgMjc3IEMgMzQgMjc2IDM2IDI3NiAzOSAyNzYgQyA0MiAyNzYgNDQgMjc2IDQ0IDI3NSBDIDQ0IDI3NCA0NiAyNzQgNDggMjc0IEMgNTAgMjc0IDUyIDI3NCA1MiAyNzMgQyA1MiAyNzIgNTQgMjcyIDU2IDI3MiBDIDU4IDI3MiA2MCAyNzIgNjAgMjcxIEMgNjAgMjcwIDYyIDI3MCA2NCAyNzAgQyA2NiAyNzAgNjggMjcwIDY4IDI2OSBDIDY4IDI2OCA3MCAyNjggNzIgMjY4IEMgNzQgMjY4IDc2IDI2OCA3NiAyNjcgQyA3NiAyNjYgNzggMjY2IDgwIDI2NiBDIDgyIDI2NiA4NCAyNjYgODQgMjY1IEMgODQgMjY0IDg2IDI2NCA4OCAyNjQgQyA5MCAyNjQgOTIgMjY0IDkyIDI2MyBDIDkyIDI2MiA5NCAyNjIgOTYgMjYyIEMgOTggMjYyIDEwMCAyNjIgMTAwIDI2MSBDIDEwMCAyNjAgMTAyIDI2MCAxMDUgMjYwIEMgMTA4IDI2MCAxMTAgMjYwIDExMCAyNTkgQyAxMTAgMjU4IDExMiAyNTggMTE0IDI1OCBDIDExNiAyNTggMTE4IDI1OCAxMTggMjU3IEMgMTE4IDI1NiAxMjAgMjU2IDEyMiAyNTYgQyAxMjQgMjU2IDEyNiAyNTYgMTI2IDI1NSBDIDEyNiAyNTQgMTI4IDI1NCAxMzAgMjU0IEMgMTMyIDI1NCAxMzQgMjU0IDEzNCAyNTMgQyAxMzQgMjUyIDEzNiAyNTIgMTM4IDI1MiBDIDE0MCAyNTIgMTQyIDI1MiAxNDIgMjUxIEMgMTQyIDI1MCAxNDQgMjUwIDE0NiAyNTAgQyAxNDggMjUwIDE1MCAyNTAgMTUwIDI0OSBDIDE1MCAyNDggMTUyIDI0OCAxNTUgMjQ4IEMgMTU4IDI0OCAxNjAgMjQ4IDE2MCAyNDcgQyAxNjAgMjQ2IDE2MiAyNDYgMTY0IDI0NiBDIDE2NiAyNDYgMTY4IDI0NiAxNjggMjQ1IEMgMTY4IDI0NCAxNzAgMjQ0IDE3MiAyNDQgQyAxNzQgMjQ0IDE3NiAyNDQgMTc2IDI0MyBDIDE3NiAyNDIgMTc4IDI0MiAxODAgMjQyIEMgMTgyIDI0MiAxODQgMjQyIDE4NCAyNDEgQyAxODQgMjQwIDE4NiAyNDAgMTg4IDI0MCBDIDE5MCAyNDAgMTkyIDI0MCAxOTIgMjM5IEMgMTkyIDIzOCAxOTQgMjM4IDE5NiAyMzggQyAxOTggMjM4IDIwMCAyMzggMjAwIDIzNyBDIDIwMCAyMzYgMjAyIDIzNiAyMDQgMjM2IEMgMjA2IDIzNiAyMDggMjM2IDIwOCAyMzUgQyAyMDggMjM0IDIxMCAyMzQgMjEzIDIzNCBDIDIxNiAyMzQgMjE4IDIzNCAyMTggMjMzIEMgMjE4IDIzMiAyMTkgMjMyIDIyMCAyMzIgQyAyMjIgMjMyIDIyMiAyMzMgMjIyIDI1OSBMIDIyMiAyODYgTCAyOTYgMjg2IEwgMzcwIDI4NiBMIDM3MCAyNDEgQyAzNzAgMTk3IDM3MCAxOTYgMzcyIDE5NiBDIDM3MyAxOTYgMzc0IDE5NiAzNzQgMTk1IEMgMzc0IDE5NCAzNzYgMTk0IDM3OCAxOTQgQyAzODAgMTk0IDM4MiAxOTQgMzgyIDE5MyBDIDM4MiAxOTIgMzg0IDE5MiAzODYgMTkyIEMgMzg4IDE5MiAzOTAgMTkyIDM5MCAxOTEgQyAzOTAgMTkwIDM5MiAxOTAgMzk0IDE5MCBDIDM5NiAxOTAgMzk4IDE5MCAzOTggMTg5IEMgMzk4IDE4OCA0MDAgMTg4IDQwMiAxODggQyA0MDQgMTg4IDQwNiAxODggNDA2IDE4NyBDIDQwNiAxODYgNDA4IDE4NiA0MTEgMTg2IEMgNDE0IDE4NiA0MTYgMTg2IDQxNiAxODUgQyA0MTYgMTg0IDQxOCAxODQgNDIwIDE4NCBDIDQyMiAxODQgNDI0IDE4NCA0MjQgMTgzIEMgNDI0IDE4MiA0MjYgMTgyIDQyOCAxODIgQyA0MzAgMTgyIDQzMiAxODIgNDMyIDE4MSBDIDQzMiAxODAgNDM0IDE4MCA0MzYgMTgwIEMgNDM4IDE4MCA0NDAgMTgwIDQ0MCAxNzkgQyA0NDAgMTc4IDQ0MiAxNzggNDQ0IDE3OCBDIDQ0NiAxNzggNDQ4IDE3OCA0NDggMTc3IEMgNDQ4IDE3NiA0NTAgMTc2IDQ1MiAxNzYgQyA0NTQgMTc2IDQ1NiAxNzYgNDU2IDE3NSBDIDQ1NiAxNzQgNDU4IDE3NCA0NjAgMTc0IEMgNDYyIDE3NCA0NjQgMTc0IDQ2NCAxNzMgQyA0NjQgMTcyIDQ2NiAxNzIgNDY4IDE3MiBDIDQ3MCAxNzIgNDcyIDE3MiA0NzIgMTcxIEMgNDcyIDE3MCA0NzQgMTcwIDQ3NyAxNzAgQyA0ODAgMTcwIDQ4MiAxNzAgNDgyIDE2OSBDIDQ4MiAxNjggNDg0IDE2OCA0ODYgMTY4IEMgNDg4IDE2OCA0OTAgMTY4IDQ5MCAxNjcgQyA0OTAgMTY2IDQ5MiAxNjYgNDk0IDE2NiBDIDQ5NiAxNjYgNDk4IDE2NiA0OTggMTY1IEMgNDk4IDE2NCA1MDAgMTY0IDUwMiAxNjQgQyA1MDQgMTY0IDUwNiAxNjQgNTA2IDE2MyBDIDUwNiAxNjIgNTA4IDE2MiA1MTAgMTYyIEMgNTEyIDE2MiA1MTQgMTYyIDUxNCAxNjEgQyA1MTQgMTYwIDUxNiAxNjAgNTE4IDE2MCBDIDUyMCAxNjAgNTIyIDE2MCA1MjIgMTU5IEMgNTIyIDE1OCA1MjQgMTU4IDUyNiAxNTggQyA1MjggMTU4IDUzMCAxNTggNTMwIDE1NyBDIDUzMCAxNTYgNTMyIDE1NiA1MzQgMTU2IEMgNTM2IDE1NiA1MzggMTU2IDUzOCAxNTUgQyA1MzggMTU0IDU0MCAxNTQgNTQzIDE1NCBDIDU0NiAxNTQgNTQ4IDE1NCA1NDggMTUzIEMgNTQ4IDE1MiA1NTAgMTUyIDU1MiAxNTIgQyA1NTQgMTUyIDU1NiAxNTIgNTU2IDE1MSBDIDU1NiAxNTAgNTU4IDE1MCA1NjAgMTUwIEMgNTYyIDE1MCA1NjQgMTUwIDU2NCAxNDkgQyA1NjQgMTQ4IDU2NiAxNDggNTY4IDE0OCBDIDU3MCAxNDggNTcyIDE0OCA1NzIgMTQ3IEMgNTcyIDE0NiA1NzQgMTQ2IDU3NiAxNDYgQyA1NzggMTQ2IDU4MCAxNDYgNTgwIDE0NSBDIDU4MCAxNDQgNTgyIDE0NCA1ODQgMTQ0IEMgNTg2IDE0NCA1ODggMTQ0IDU4OCAxNDMgQyA1ODggMTQyIDU4OSAxNDIgNTkwIDE0MiBDIDU5MiAxNDIgNTkyIDE0MyA1OTIgMzUzIEwgNTkyIDU2NCBMIDUxOCA1NjQgTCA0NDQgNTY0IEwgNDQ0IDU3NSBMIDQ0NCA1ODYgTCAzNzYgNTg2IFoiIGZpbGw9IiNGRjgwMTUiLz48cGF0aCBkPSJNIDMgMTQyIEwgMCAxNDIgTCAwIDcxIEwgMCAwIEwgMjkyIDAgQyA0ODYgMCA1ODQgMCA1ODQgMSBDIDU4NCAyIDU4MiAyIDU4MCAyIEMgNTc4IDIgNTc2IDIgNTc2IDMgQyA1NzYgNCA1NzQgNCA1NzIgNCBDIDU3MCA0IDU2OCA0IDU2OCA1IEMgNTY4IDYgNTY2IDYgNTY0IDYgQyA1NjIgNiA1NjAgNiA1NjAgNyBDIDU2MCA4IDU1OCA4IDU1NiA4IEMgNTU0IDggNTUyIDggNTUyIDkgQyA1NTIgMTAgNTUwIDEwIDU0NyAxMCBDIDU0NCAxMCA1NDIgMTAgNTQyIDExIEMgNTQyIDEyIDU0MCAxMiA1MzggMTIgQyA1MzYgMTIgNTM0IDEyIDUzNCAxMyBDIDUzNCAxNCA1MzIgMTQgNTMwIDE0IEMgNTI4IDE0IDUyNiAxNCA1MjYgMTUgQyA1MjYgMTYgNTI0IDE2IDUyMiAxNiBDIDUyMCAxNiA1MTggMTYgNTE4IDE3IEMgNTE4IDE4IDUxNiAxOCA1MTQgMTggQyA1MTIgMTggNTEwIDE4IDUxMCAxOSBDIDUxMCAyMCA1MDggMjAgNTA2IDIwIEMgNTA0IDIwIDUwMiAyMCA1MDIgMjEgQyA1MDIgMjIgNTAwIDIyIDQ5OCAyMiBDIDQ5NiAyMiA0OTQgMjIgNDk0IDIzIEMgNDk0IDI0IDQ5MiAyNCA0OTAgMjQgQyA0ODggMjQgNDg2IDI0IDQ4NiAyNSBDIDQ4NiAyNiA0ODQgMjYgNDgxIDI2IEMgNDc4IDI2IDQ3NiAyNiA0NzYgMjcgQyA0NzYgMjggNDc0IDI4IDQ3MiAyOCBDIDQ3MCAyOCA0NjggMjggNDY4IDI5IEMgNDY4IDMwIDQ2NiAzMCA0NjQgMzAgQyA0NjIgMzAgNDYwIDMwIDQ2MCAzMSBDIDQ2MCAzMiA0NTggMzIgNDU2IDMyIEMgNDU0IDMyIDQ1MiAzMiA0NTIgMzMgQyA0NTIgMzQgNDUwIDM0IDQ0OCAzNCBDIDQ0NiAzNCA0NDQgMzQgNDQ0IDM1IEMgNDQ0IDM2IDQ0MiAzNiA0NDAgMzYgQyA0MzggMzYgNDM2IDM2IDQzNiAzNyBDIDQzNiAzOCA0MzQgMzggNDMyIDM4IEMgNDMwIDM4IDQyOCAzOCA0MjggMzkgQyA0MjggNDAgNDI2IDQwIDQyNCA0MCBDIDQyMiA0MCA0MjAgNDAgNDIwIDQxIEMgNDIwIDQyIDQxOCA0MiA0MTUgNDIgQyA0MTIgNDIgNDEwIDQyIDQxMCA0MyBDIDQxMCA0NCA0MDggNDQgNDA2IDQ0IEMgNDA0IDQ0IDQwMiA0NCA0MDIgNDUgQyA0MDIgNDYgNDAwIDQ2IDM5OCA0NiBDIDM5NiA0NiAzOTQgNDYgMzk0IDQ3IEMgMzk0IDQ4IDM5MiA0OCAzOTAgNDggQyAzODggNDggMzg2IDQ4IDM4NiA0OSBDIDM4NiA1MCAzODQgNTAgMzgyIDUwIEMgMzgwIDUwIDM3OCA1MCAzNzggNTEgQyAzNzggNTIgMzc2IDUyIDM3NCA1MiBDIDM3MiA1MiAzNzAgNTIgMzcwIDUzIEMgMzcwIDU0IDM2OCA1NCAzNjYgNTQgQyAzNjQgNTQgMzYyIDU0IDM2MiA1NSBDIDM2MiA1NiAzNjAgNTYgMzU3IDU2IEMgMzU0IDU2IDM1MiA1NiAzNTIgNTcgQyAzNTIgNTggMzUwIDU4IDM0OCA1OCBDIDM0NiA1OCAzNDQgNTggMzQ0IDU5IEMgMzQ0IDYwIDM0MiA2MCAzNDAgNjAgQyAzMzggNjAgMzM2IDYwIDMzNiA2MSBDIDMzNiA2MiAzMzQgNjIgMzMyIDYyIEMgMzMwIDYyIDMyOCA2MiAzMjggNjMgQyAzMjggNjQgMzI2IDY0IDMyNCA2NCBDIDMyMiA2NCAzMjAgNjQgMzIwIDY1IEMgMzIwIDY2IDMxOCA2NiAzMTYgNjYgQyAzMTQgNjYgMzEyIDY2IDMxMiA2NyBDIDMxMiA2OCAzMTAgNjggMzA4IDY4IEMgMzA2IDY4IDMwNCA2OCAzMDQgNjkgQyAzMDQgNzAgMzAyIDcwIDMwMCA3MCBDIDI5OCA3MCAyOTYgNzAgMjk2IDcxIEMgMjk2IDcyIDI5NCA3MiAyOTEgNzIgQyAyODggNzIgMjg2IDcyIDI4NiA3MyBDIDI4NiA3NCAyODQgNzQgMjgyIDc0IEMgMjgwIDc0IDI3OCA3NCAyNzggNzUgQyAyNzggNzYgMjc2IDc2IDI3NCA3NiBDIDI3MiA3NiAyNzAgNzYgMjcwIDc3IEMgMjcwIDc4IDI2OCA3OCAyNjYgNzggQyAyNjQgNzggMjYyIDc4IDI2MiA3OSBDIDI2MiA4MCAyNjAgODAgMjU4IDgwIEMgMjU2IDgwIDI1NCA4MCAyNTQgODEgQyAyNTQgODIgMjUyIDgyIDI1MCA4MiBDIDI0OCA4MiAyNDYgODIgMjQ2IDgzIEMgMjQ2IDg0IDI0NCA4NCAyNDIgODQgQyAyNDAgODQgMjM4IDg0IDIzOCA4NSBDIDIzOCA4NiAyMzYgODYgMjM0IDg2IEMgMjMyIDg2IDIzMCA4NiAyMzAgODcgQyAyMzAgODggMjI4IDg4IDIyNSA4OCBDIDIyMiA4OCAyMjAgODggMjIwIDg5IEMgMjIwIDkwIDIxOCA5MCAyMTYgOTAgQyAyMTQgOTAgMjEyIDkwIDIxMiA5MSBDIDIxMiA5MiAyMTAgOTIgMjA4IDkyIEMgMjA2IDkyIDIwNCA5MiAyMDQgOTMgQyAyMDQgOTQgMjAyIDk0IDIwMCA5NCBDIDE5OCA5NCAxOTYgOTQgMTk2IDk1IEMgMTk2IDk2IDE5NCA5NiAxOTIgOTYgQyAxOTAgOTYgMTg4IDk2IDE4OCA5NyBDIDE4OCA5OCAxODYgOTggMTg0IDk4IEMgMTgyIDk4IDE4MCA5OCAxODAgOTkgQyAxODAgMTAwIDE3OCAxMDAgMTc2IDEwMCBDIDE3NCAxMDAgMTcyIDEwMCAxNzIgMTAxIEMgMTcyIDEwMiAxNzAgMTAyIDE2OCAxMDIgQyAxNjYgMTAyIDE2NCAxMDIgMTY0IDEwMyBDIDE2NCAxMDQgMTYyIDEwNCAxNTkgMTA0IEMgMTU2IDEwNCAxNTQgMTA0IDE1NCAxMDUgQyAxNTQgMTA2IDE1MyAxMDYgMTUxIDEwNiBDIDE0OSAxMDYgMTQ4IDEwNiAxNDggMTA3IEMgMTQ4IDEwOCAxNDYgMTA4IDE0MyAxMDggQyAxNDAgMTA4IDEzOCAxMDggMTM4IDEwOSBDIDEzOCAxMTAgMTM2IDExMCAxMzQgMTEwIEMgMTMyIDExMCAxMzAgMTEwIDEzMCAxMTEgQyAxMzAgMTEyIDEyOCAxMTIgMTI2IDExMiBDIDEyNCAxMTIgMTIyIDExMiAxMjIgMTEzIEMgMTIyIDExNCAxMjAgMTE0IDExOCAxMTQgQyAxMTYgMTE0IDExNCAxMTQgMTE0IDExNSBDIDExNCAxMTYgMTEyIDExNiAxMTAgMTE2IEMgMTA4IDExNiAxMDYgMTE2IDEwNiAxMTcgQyAxMDYgMTE4IDEwNCAxMTggMTAyIDExOCBDIDEwMCAxMTggOTggMTE4IDk4IDExOSBDIDk4IDEyMCA5NiAxMjAgOTQgMTIwIEMgOTIgMTIwIDkwIDEyMCA5MCAxMjEgQyA5MCAxMjIgODggMTIyIDg2IDEyMiBDIDg0IDEyMiA4MiAxMjIgODIgMTIzIEMgODIgMTI0IDgwIDEyNCA3NyAxMjQgQyA3NCAxMjQgNzIgMTI0IDcyIDEyNSBDIDcyIDEyNiA3MCAxMjYgNjggMTI2IEMgNjYgMTI2IDY0IDEyNiA2NCAxMjcgQyA2NCAxMjggNjIgMTI4IDYwIDEyOCBDIDU4IDEyOCA1NiAxMjggNTYgMTI5IEMgNTYgMTMwIDU0IDEzMCA1MiAxMzAgQyA1MCAxMzAgNDggMTMwIDQ4IDEzMSBDIDQ4IDEzMiA0NiAxMzIgNDQgMTMyIEMgNDIgMTMyIDQwIDEzMiA0MCAxMzMgQyA0MCAxMzQgMzggMTM0IDM1IDEzNCBDIDMyIDEzNCAzMCAxMzQgMzAgMTM1IEMgMzAgMTM2IDI4IDEzNiAyNiAxMzYgQyAyNCAxMzYgMjIgMTM2IDIyIDEzNyBDIDIyIDEzOCAyMCAxMzggMTggMTM4IEMgMTYgMTM4IDE0IDEzOCAxNCAxMzkgQyAxNCAxNDAgMTIgMTQwIDEwIDE0MCBDIDggMTQwIDYgMTQwIDYgMTQxIEMgNiAxNDIgNSAxNDIgMyAxNDIgWiIgZmlsbD0iI0ZGODAxNSIvPgogIDwvZz4KICA8dGV4dCB4PSIzMDAiIHk9IjIxMiIgZm9udC1mYW1pbHk9IkJydXRhbE1pbGsgTm8yLCBNb250c2VycmF0LCBBcmlhbCBCbGFjaywgc2Fucy1zZXJpZiIKICAgICAgICBmb250LXdlaWdodD0iODAwIiBmb250LXNpemU9IjIwMCIgbGV0dGVyLXNwYWNpbmc9Ii00IiBmaWxsPSIjRkZGRkZGIj5URUM8L3RleHQ+CiAgPHRleHQgeD0iNzE4IiB5PSIyMTIiIGZvbnQtZmFtaWx5PSJCcnV0YWxNaWxrIE5vMiwgTW9udHNlcnJhdCwgQXJpYWwgQmxhY2ssIHNhbnMtc2VyaWYiCiAgICAgICAgZm9udC13ZWlnaHQ9IjgwMCIgZm9udC1zaXplPSIyMDAiIGxldHRlci1zcGFjaW5nPSItNCIgZmlsbD0iI0ZGODAxNSI+R1JVQTwvdGV4dD4KPC9zdmc+Cg=='
import { APP_VERSION } from '@/config/version'
import { ROTA_ORCAMENTO_INTERNA } from '@/config/links'

const STORAGE_KEY_PREFIX = 'tecgruas_ignorar_capa_v1_'

export function devePularCapa(userId?: string): boolean {
  if (typeof window === 'undefined') return false
  // Forçar exibição via query param ?verCapa=true
  const params = new URLSearchParams(window.location.search)
  if (params.get('capa') === '1' || params.get('verCapa') === 'true') return false
  if (!userId) return false
  return localStorage.getItem(`${STORAGE_KEY_PREFIX}${userId}`) === 'true'
}

export function marcarPularCapa(userId: string, pular: boolean) {
  if (typeof window === 'undefined' || !userId) return
  if (pular) {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${userId}`, 'true')
  } else {
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}${userId}`)
  }
}

interface CapaBoasVindasProps {
  onContinuar: () => void
}

export function CapaBoasVindas({ onContinuar }: CapaBoasVindasProps) {
  const navigate = useNavigate()
  const {
    profile,
    user,
    perfilEfetivoId,
    isConstrutora,
    isAdmin,
    isGestor,
    isLadoCliente,
    canSolicitarCotacao,
    canManageUsers,
  } = useAuth()
  const { abrirTutorial } = useOnboarding()

  // Brand Whitelabel do Cliente/Licenciado
  const [brandLicenciado, setBrandLicenciado] = useState<BrandPortal | null>(null)

  useEffect(() => {
    let ativo = true
    if (profile?.clienteId) {
      carregarBrandPorCliente(profile.clienteId).then((b) => {
        if (ativo && b && b.nome) {
          setBrandLicenciado(b)
        }
      })
    }
    return () => {
      ativo = false
    }
  }, [profile?.clienteId])

  // Conectividade
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  )

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Checkbox não mostrar novamente
  const [naoMostrarNovamente, setNaoMostrarNovamente] = useState<boolean>(() => {
    if (user?.id) {
      return localStorage.getItem(`${STORAGE_KEY_PREFIX}${user.id}`) === 'true'
    }
    return false
  })

  // Modal Convite e Tutorial de Orçamento
  const [modalConviteAberto, setModalConviteAberto] = useState(false)
  const [modalOrcamentoTutorialAberto, setModalOrcamentoTutorialAberto] = useState(() => {
    try {
      const jaViu = localStorage.getItem(CHAVE_STORAGE_TUTORIAL_ORCAMENTO)
      return jaViu !== 'true'
    } catch {
      return false
    }
  })
  const [copiadoLink, setCopiadoLink] = useState(false)

  // Data atual por extenso em português
  const dataExtenso = useMemo(() => {
    const hoje = new Date()
    const str = hoje.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    return str.charAt(0).toUpperCase() + str.slice(1)
  }, [])

  // Nome e perfil formatado
  const nomeUsuario = profile?.nome || user?.email?.split('@')[0] || 'Usuário'
  const papelFormatado = formatarPapelParaConvite(profile?.papel || perfilEfetivoId)
  const vinculoEmpresa = profile?.construtoraNome || profile?.clienteNome

  // Ação continuar
  const handleAvancar = () => {
    if (user?.id) {
      marcarPularCapa(user.id, naoMostrarNovamente)
    }
    onContinuar()
  }

  // Ação direta ao Orçamento:
  // Redireciona sempre para o wizard nativo definitivo (/solicitar-acesso)
  const handleIrParaOrcamento = () => {
    if (user?.id) {
      marcarPularCapa(user.id, naoMostrarNovamente)
    }
    navigate(ROTA_ORCAMENTO_INTERNA)
  }

  // Ação compartilhar link
  const handleCompartilhar = async () => {
    const dados = {
      title: 'tecgruas control',
      text: 'tecgruas control — Gestão de frotas de gruas e elevadores de cremalheira (NR-18/NR-35):',
      url: APP_PUBLIC_URL,
    }
    if (navigator?.share) {
      try {
        await navigator.share(dados)
        toast.success('Compartilhamento aberto com sucesso!')
        return
      } catch (err: any) {
        if (err?.name === 'AbortError') return
      }
    }
    // Fallback cópia
    try {
      await navigator.clipboard.writeText(APP_PUBLIC_URL)
      setCopiadoLink(true)
      toast.success('Link copiado para a área de transferência!')
      setTimeout(() => setCopiadoLink(false), 2500)
    } catch {
      toast.error('Não foi possível copiar o link.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0E1B3B] via-[#162C5F] to-[#0A1329] text-white flex flex-col justify-between selection:bg-[#F48224]/30">
      {/* Topo / Barra de Identidade */}
      <header className="border-b border-white/10 bg-[#0A1329]/60 backdrop-blur-md px-4 sm:px-8 py-3.5 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* Logo e Nome (ou Marca do Licenciado Whitelabel) */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl bg-white/10 p-1.5 border border-white/20 flex items-center justify-center shrink-0 shadow-md"
              style={brandLicenciado?.cor ? { borderColor: brandLicenciado.cor } : undefined}
            >
              {brandLicenciado?.logoUrl ? (
                <img
                  src={brandLicenciado.logoUrl}
                  alt={brandLicenciado.nome}
                  className="w-full h-full object-contain rounded-lg select-none bg-white/90 p-0.5"
                  onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
                />
              ) : (
                <img
                  src={logomarca}
                  alt="tecgruas control"
                  className="w-full h-full object-contain rounded-lg select-none"
                />
              )}
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-black text-lg text-white leading-none tracking-tight truncate max-w-[200px] sm:max-w-xs">
                  {brandLicenciado?.nome || 'TECGRUAS'}
                </span>
                {!brandLicenciado?.nome && (
                  <span className="text-[10px] uppercase tracking-wider text-[#F48224] font-bold">
                    CONTROL
                  </span>
                )}
                {brandLicenciado?.nome && (
                  <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.2 rounded bg-white/20 text-white font-bold">
                    WHITELABEL
                  </span>
                )}
              </div>
              <p className="text-[11px] text-white/70">
                {brandLicenciado?.nome
                  ? 'Gestão de Frotas, Gruas e Cremalheiras'
                  : 'Gruas & Elevadores de Cremalheira'}
              </p>
            </div>
          </div>

          {/* Status Online / Offline + Data + Ações Principais do Topo */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {isOnline ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Online</span>
              </span>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold">
                <WifiOff className="w-3.5 h-3.5 text-amber-400" />
                <span>Modo Offline</span>
              </span>
            )}

            <Button
              onClick={handleAvancar}
              className="bg-[#F48224] hover:bg-[#E07116] text-white font-bold text-xs h-9 px-3.5 sm:px-4 rounded-xl shadow-lg gap-1.5 shrink-0"
            >
              <span>Entrar no Painel</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Corpo Central */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-8">
        {/* Banner de Boas-vindas Personalizado */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-80 h-80 bg-[#F48224]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#F48224]" />
                {dataExtenso}
              </span>
              <span className="text-white/40">•</span>
              <span className="font-mono text-white/60">v{APP_VERSION}</span>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Olá, {nomeUsuario}! 👋
              </h1>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge className="bg-[#F48224] text-white hover:bg-[#F48224] border-none font-bold text-xs px-3 py-0.5 uppercase tracking-wide">
                  {papelFormatado}
                </Badge>
                {vinculoEmpresa && (
                  <span className="text-xs sm:text-sm text-white/80 font-medium">
                    vinculado a <strong className="text-white">{vinculoEmpresa}</strong>
                  </span>
                )}
              </div>
            </div>

            {/* Apresentação Comercial Curta + Regra NeRo */}
            <p className="text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed pt-2">
              Bem-vindo ao <strong>{brandLicenciado?.nome || 'tecgruas control'}</strong>,
              plataforma digital para gestão técnica, manutenção preventiva e{' '}
              <em>apoio à rastreabilidade e organização de controles conforme NR-18 e NR-35</em>{' '}
              para gruas e elevadores de cremalheira.
            </p>

            {/* Destaque Comercial consultivo (visível estritamente para gestor/admin ou gestor cliente com canSolicitarCotacao) */}
            {canSolicitarCotacao && (
              <div className="mt-3 p-3.5 rounded-2xl bg-white/10 border border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#F48224] text-white flex items-center justify-center font-bold shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-white/90">
                    {isAdmin
                      ? 'Administração tecgruas: apresentação comercial e governança de contratos.'
                      : 'Precisa de novo equipamento, montagem ou ascensão? Solicite cotação diretamente com o Plantão tecgruas.'}
                  </span>
                </div>
                {isAdmin ? (
                  <Link
                    to="/apresentacao-comercial"
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-[11px] transition-colors"
                  >
                    Ver Apresentação Comercial &rarr;
                  </Link>
                ) : (
                  <Link
                    to="/portal/solicitacoes?tipo=orcamento"
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-[#F48224] hover:bg-[#E07116] text-white font-bold text-[11px] transition-colors"
                  >
                    Solicitar Cotação &rarr;
                  </Link>
                )}
              </div>
            )}

            {/* Botão de prosseguir com destaque + Tecla de acesso ao Orçamento na mesma linha */}
            <div className="pt-4 flex flex-col lg:flex-row lg:items-center gap-4 justify-between border-t border-white/10">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="pular-capa"
                  checked={naoMostrarNovamente}
                  onCheckedChange={(checked) => setNaoMostrarNovamente(Boolean(checked))}
                  className="border-white/40 data-[state=checked]:bg-[#F48224] data-[state=checked]:border-[#F48224]"
                />
                <Label
                  htmlFor="pular-capa"
                  className="text-xs text-white/80 cursor-pointer font-medium select-none"
                >
                  Não mostrar esta capa novamente ao abrir o app (você pode revê-la a qualquer
                  momento pelo menu)
                </Label>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                {/* Botão Solicitar Orçamento com destaque laranja fixo e visível sempre ao lado de Entrar no Sistema */}
                <Button
                  type="button"
                  onClick={handleIrParaOrcamento}
                  size="lg"
                  className="bg-[#F48224] hover:bg-[#E07116] text-white font-black text-sm h-11 px-6 rounded-2xl shadow-xl gap-2 transition-transform active:scale-95 border-2 border-[#F48224] shrink-0"
                >
                  <Calculator className="w-4 h-4 text-white" />
                  <span>Solicitar Orçamento</span>
                </Button>

                <Button
                  onClick={handleAvancar}
                  size="lg"
                  variant="outline"
                  className="bg-white/15 hover:bg-white/25 text-white border-2 border-white/30 font-extrabold text-sm h-11 px-7 rounded-2xl shadow-xl gap-2 transition-transform active:scale-95 shrink-0"
                >
                  <span>Entrar no Sistema</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Affordance de rolagem da capa: indica que há atalhos, indicadores e termos abaixo */}
            <div className="pt-2 flex justify-center">
              <a
                href="#secao-atalhos-capa"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/60 hover:text-[#F48224] transition-colors py-1 px-3 rounded-full hover:bg-white/5"
              >
                <span>Mais recursos e indicadores abaixo</span>
                <ArrowRight className="w-3 h-3 rotate-90 text-[#F48224] animate-bounce" />
              </a>
            </div>
          </div>
        </section>

        <div id="secao-atalhos-capa" className="scroll-mt-20" />

        {/* Grade de Ações Rápidas: Convite, Tutorial, FAQ, Compartilhar */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card Convite: apenas admin e representantes legais autorizados a gerenciar acessos */}
          {canManageUsers ? (
            <div
              onClick={() => setModalConviteAberto(true)}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F48224]/20 text-[#F48224] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <UserPlus className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                  Acesso
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-white group-hover:text-[#F48224] transition-colors">
                  Convidar / Gerar Convite
                </h3>
                <p className="text-xs text-white/70 mt-1">
                  Gere mensagem personalizada com instruções de primeiro acesso e link oficial.
                </p>
              </div>
              <span className="text-xs font-bold text-[#F48224] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Abrir convite &rarr;
              </span>
            </div>
          ) : (
            <Link
              to={isLadoCliente ? '/portal/solicitacoes' : '/solicitacoes'}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F48224]/20 text-[#F48224] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <HardHat className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                  Atendimento
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-white group-hover:text-[#F48224] transition-colors">
                  Solicitações & Chamados
                </h3>
                <p className="text-xs text-white/70 mt-1">
                  Acompanhe ordens de serviço, manutenções preventivas e corretivas em tempo real.
                </p>
              </div>
              <span className="text-xs font-bold text-[#F48224] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Ver chamados &rarr;
              </span>
            </Link>
          )}

          {/* Card Tutorial */}
          <div
            onClick={() => abrirTutorial()}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                Onboarding
              </span>
            </div>
            <div>
              <h3 className="font-bold text-sm text-white group-hover:text-blue-300 transition-colors">
                Tutorial do Seu Perfil
              </h3>
              <p className="text-xs text-white/70 mt-1">
                Apresentação passo a passo das rotinas e permissões do perfil {papelFormatado}.
              </p>
            </div>
            <span className="text-xs font-bold text-blue-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Iniciar tutorial &rarr;
            </span>
          </div>

          {/* Card FAQ */}
          <Link
            to="/ajuda-faq"
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                <HelpCircle className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                Suporte
              </span>
            </div>
            <div>
              <h3 className="font-bold text-sm text-white group-hover:text-purple-300 transition-colors">
                Ajuda & FAQ
              </h3>
              <p className="text-xs text-white/70 mt-1">
                Dúvidas frequentes sobre rotinas de campo, manutenções, chamados e relatórios.
              </p>
            </div>
            <span className="text-xs font-bold text-purple-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Ver perguntas frequentes &rarr;
            </span>
          </Link>

          {/* Card Compartilhar */}
          <div
            onClick={handleCompartilhar}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Share2 className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                {copiadoLink ? 'Copiado!' : 'Compartilhar'}
              </span>
            </div>
            <div>
              <h3 className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors">
                Compartilhar App
              </h3>
              <p className="text-xs text-white/70 mt-1">
                Copie ou envie o link oficial (app.tecgruas.com.br) para sua equipe técnica.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              {copiadoLink ? 'Link copiado!' : 'Compartilhar link &rarr;'}
            </span>
          </div>
        </section>

        {/* Bloco "Indicadores da Construção Civil" (Ilustrativo / Referencial do Setor) */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#F48224]" />
              <h2 className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
                Indicadores de Referência — Construção Civil & Elevação de Cargas
              </h2>
            </div>
            <Badge
              variant="outline"
              className="text-[10px] text-white/70 border-white/20 self-start sm:self-auto"
            >
              Informativo · Parâmetros Técnicos do Setor
            </Badge>
          </div>
          <p className="text-xs text-white/70 max-w-3xl">
            Dados de referência e boas práticas consolidadas da indústria da construção civil para
            gestão de içamento e segurança do trabalho:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                Disponibilidade Mecânica Alvo
              </span>
              <div className="text-2xl font-black text-[#F48224]">≥ 95%</div>
              <p className="text-[11px] text-white/60">
                Padrão recomendado para gruas fixas e ascensionais em ciclo contínuo de obra.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                Plano de Carga & NR-18
              </span>
              <div className="text-2xl font-black text-emerald-400">100%</div>
              <p className="text-[11px] text-white/60">
                Obrigatoriedade de inspeção diária pré-operacional antes do primeiro içamento da
                jornada.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                Prevenção & Horímetro
              </span>
              <div className="text-2xl font-black text-blue-300">250h / 3 meses</div>
              <p className="text-[11px] text-white/60">
                Intervalo típico para preventivas sistemáticas de lubrificação, freios e cabos.
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer NeRo */}
        <div className="rounded-2xl bg-black/20 border border-white/10 p-4 text-xs text-white/70 space-y-1">
          <p className="font-semibold text-white flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#F48224]" />
            Apoio à Rastreabilidade e Organização de Controles (NR-18 / NR-35)
          </p>
          <p className="leading-relaxed text-[11px]">
            O tecgruas control é um instrumento de apoio à organização de dados técnicos, registros
            de intervenções e histórico operacional. A plataforma não emite aprovação automática de
            operações nem substitui a responsabilidade técnica, laudo, ART ou inspeção de
            profissional legalmente habilitado.
          </p>
        </div>
      </main>

      {/* Rodapé da Capa: Links Institucionais (Privacidade, Termos, LGPD, Direitos Autorais) */}
      <footer className="border-t border-white/10 bg-[#080F21]/80 px-4 sm:px-8 py-5 mt-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <div className="text-center md:text-left">
            <p className="font-bold text-white">© {new Date().getFullYear()} tecgruas control</p>
            <p className="text-[11px] text-white/50">
              Gestão de Frota, Gruas e Elevadores de Cremalheira
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
            <Link
              to="/privacidade"
              className="text-white/80 hover:text-[#F48224] hover:underline transition-colors"
            >
              Privacidade
            </Link>
            <span className="text-white/30">•</span>
            <Link
              to="/termos?modo=leitura"
              className="text-white/80 hover:text-[#F48224] hover:underline transition-colors"
            >
              Termos de Uso
            </Link>
            <span className="text-white/30">•</span>
            <Link
              to="/lgpd"
              className="text-white/80 hover:text-[#F48224] hover:underline transition-colors"
            >
              LGPD
            </Link>
            <span className="text-white/30">•</span>
            <Link
              to="/direitos-autorais"
              className="text-white/80 hover:text-[#F48224] hover:underline transition-colors"
            >
              Direitos Autorais
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={handleAvancar}
              size="sm"
              className="bg-white/15 hover:bg-white/25 text-white border border-white/20 font-bold text-xs h-8 px-4 rounded-xl shadow-md gap-1"
            >
              <span>Entrar no Sistema</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </footer>

      {/* Modal de Convite de Usuário */}
      <ModalConviteUsuario
        open={modalConviteAberto}
        onOpenChange={setModalConviteAberto}
        usuario={{
          nome: nomeUsuario,
          email: user?.email || '',
          papel: profile?.papel || perfilEfetivoId,
          construtoraNome: vinculoEmpresa,
        }}
        isAdmin={isAdmin}
      />

      {/* Modal Explicativo / Stepper do Fluxo de Orçamento */}
      <ModalTutorialOrcamento
        open={modalOrcamentoTutorialAberto}
        onOpenChange={setModalOrcamentoTutorialAberto}
        onIrParaSolicitacao={handleIrParaOrcamento}
      />
    </div>
  )
}
