import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase/client'
import { Lock, Eye, EyeOff, CheckCircle2, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react'
const logoAltGruasControl =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoAAAACgCAYAAACc/t08AAAUOUlEQVR4nO3de7SvVVno8e8GxQtb1ExCpwkoWkxBwwvCFJUYaIJZQuJAicgM6iDoxkq84skbhqfkiKlpJahAoWlqCENNEHQaakeQnCKUpDSRIEGBBLmeP+a7bbFdl/f9XdfafD9j/MaA9ZvvnA/rwnrWvDwTJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJK1G6+YdgKTZCjGtBx4HPAp4CPAAYCvgNuAG4GrgcqDUkq+YYVz3Anbp4noY8DPAvYE7gf8GrgP+A7gM+GYt+cezik13DyGmLWjff79I+x58EHA/YEvgVtr34TXA94BLgctqybfOJ1ppPCaAWpVCTO8Hdp13HMC+teQfAISYdgXeP4cYTqglnzFOByGmxwIHA/vRkr++P/vfAz4LfAQ4a9K/7EJMjwIOAvYHdgfu2fPRW4AvA2cDZ9SSLxth7El9PW8BbgK+D1wJXAJcDHyllnzLqJ2GmDYAv9mz+QGjJOsDxri9lvzkof0vMt5uwPt6Nj+zlvz6ccdcSfcH0UHAAcDTgW0GPH4LcCFwHvBp4Jxa8m2TjlGahnvMOwBpCTsDT5h3ENz1Z2Rr5hPTtqM8FGJaBxwIvIKWXI3iIcCh3es/Q0wnASfVkq8fsb+NsT0L+CNgnxG72ArYq3u9KcR0Di1RPntAH9P+et4UYjobOBX4+AiJwcPoH9+9BvY9dIzbR+x/U8f0HA9g5xDTibXk6yY09l2EmO4PHAu8hGFJ30Jb0X62dgf+EPh+iOk04J215EsnEqg0JVvMOwBJkxdieiJthuwjjJ78berngDcBl4WYDhsxrseFmM4HzmL05G8xvwycFWL6fIhplwn2O4770GaVPgJcGmJ6YZeU3y2FmB5Km4Xu677A708plgNoS7ivYvTkbzEPAo4GLgkxnRpiesAE+5YmygRQ2oyEmLYIMb0BuAB44pSG2RY4OcT00RDT/XrGtS7E9Ergq7RZu2l5GvDPIaaXTXGMUexImwk8M8T04HkHMydH0X+J/yfPhJiGPrOsENObgY8y4sx6T+uAvWl7BqVVyQRQ2kyEmO4LfAJ4HbP52T4AyCGmsEJc96HNgh3PbLadbAWcGGL6qxDTatvmsh9wQYhpx3kHMkvd98DvjfDoQ4HnTzCOtwCvnlR/K3ifB0S0mpkASpuBLvk7C3j2jIfeBfhciGnR2ZTuF/+ZtL2Is/Y7wCndyc7VZEfgsyGmn513IDN0KO1U9yj+YBIBhJieS1vynYXb6X/YRZqL1fY/RkkDdQnO6bTlz3l4NPCnm36wi+tDtP1583Ig8Jg5jr+URwB/Pe8gZqHb9zjOkvxuIaaxvre7P0ROGqePgf6+llxnOJ40mAmgtPa9Cvi1OY7/ZWDDIh8/lvnM/G10Ha2Mz8VzjGE5zwkxPWfeQczAs4A4Zh/jzgIeSjvxPNQVtH2rX6KVe7mSVpdyJX8+wljSTK22/THSRp+jFf3tYxvgGT3bXgJ8Y0AcoxYbPgP42ojPbupLS73R1ff73yP2+6/AZ4B/oRV/voV2inFnYF9gtx59nAU8r5b8o0XiesOIcV3ZxXVh9883006Ebg88ifa1Xunk5n8Az6olD/laL+drwNcX+fg6WjmZRwCPpRUMHuK1wCfHC23VO2YCfTwnxLRTLflfR3z+kAFt/x14I20W79pN31xQSP1pwHOAPbhrXc1vAueOGKc0MyaAWpVqyb03andlP/rO8vxdLfm1o0U1yCdryR+awTgnMfzn+BzguFryF5Zr1BVKfgPw3CWafBB48RIb3UeJ68u0AyyfqSUvOcsSYro3bUbnOBaf1Sm05G+St5icUUt+63INQkw/A/wv2n9D37p8u4eYdq4lf3PcAFejENNj6P/H2XLW0WaZjxohhnsBe/ZsfjnwxMUSv41qyTcCX+xex4eYHg78Lq1kzYOBdy/3/SutFi4BS2tUiOmZDNv3dwfwslryPislfwC15ItryQfQTmHeuMnbbwMOWyz5GyGuO4HXAHvWkj+90i/PWvLNteT30WYq/3KTtzPw1FleYbcgrmtryW+mzZ4OuQHkV6YU0mrQd/bvph5tDgsxPXCEGHagf/mZdy2X/C2mlvzdWvJx3TgvBz4wKDppTkwApbVr6L6oF9WS3zF0kFryh2m1+67ZOG4t+RXLJGpD4zqilvyWWvIdA+O6sZZ8OO2AwZ20pdR9h/4Cn7QuuT5xwCNPmlIoc9WdDO9zzdxXgPf0aLceOHyEUO4/oO0NI/QPQC35R7Xkt9eSfzhqH9IsmQBKa1BXe2/I0tpJteSRZyZqyRd14x1SS/6zCcb1rlryprN4Q2N7RzfmgbXkPjNJs3DKgLaba03A36ffUvh7gPf27POoEWo7DqnFd0SIaeuB/UtrkgmgtDb9GnfdeL6c/6IdNhhLLfmiWvJpKzQbGtcrx4uqqSX/4wh37U7TJbQl9z5GrY+3anX77l7So+n1wN/Wki8BPt+j/c8DzxsYzvcGtH08cFGI6bCutqa02fIQiDQd20/gTtrLaslLnULee0A/76olXz9mLH3tPaDtO2vJIy+5rWa15DtCTLfSbwZsc/xD/AX0u2rt1FryxuvS3gs8vcczxwB/0zeQWvJVIaargO16PvJI4GTgXSGmc4HzaHtLv7qKZpilsZkAStPxpu41jp1pM0mLecKAfk4fM44hhsR16tSimLPuvt++J4E3xyR4Q892C/f+/R3wf4GVbkjZPcSUasl5QDyfAI4Y0B5a6aH9uxfAbSGmr9NO/54HnFdLvnpgn9KqsTn+5Slt1ro9UDv0bH5Vt7w2dQPjqmPUdFsLhhR4/u7UopiDENM+tDp5K/mnWvJPait2s919906+fGBYf8qwvYCLuQdtifho4MPAVSGmC0JMrwsx7TRm39LMmQBKa8+D6V9weJb15YbENZOkdB66eoCvH/DIRdOKZU429Gz3F4t8rO/9uQeEmHofnqklX8qwr0kf64DdabUyLw0xfSrE9OQJjyFNjUvA0tqzfkDb708tip82JK6xS7WEmE5m5eXCj3c1A2eiK3x8KvDwAY99bkrhzFyI6ReAX+3R9Ie023Luopb8rRDTOax8f/QWtJm4ITOBb6XdW/3bA57pax2wH7BfiOkU4KUz3HcrjcQEUFp7+p6yBbh9alH8tCFxDar5t4R9gbBCm0ktM+8SYnruIh9feBXc02mJy5DPw78DKxblXkNeRr///g9uen3gAu9l5QQQ4PAQ0x/3rbtXS74zxPQ7wLdpt8hM6/ffYcCTQ0zPqCX3vc5SmjkTQGnt+e+Vm/zEKDcnjGq1xjUJhzDsPtm+ThhaAHu16m7pOKxn8+Xq/n2MViJopdnd9cCLgSXrUm6qK17+xhDTx4A/4X8OeEzaLwKfCjHtueCUs7SquAdQWnuGLOs+cmpR/LQhcT16alGsHRex/J63IffJjvrHfN8r0vokqUfQTs6u5Eu15CXv7u4Og5zcM66XjlAYmlryv9SSnw38EvBuWsI5absCb5xCv9JEOAMoTcf3GH+f26I1AGvJN4eYKisvfwI8MsS0XS35qjFjWdHAuHYIMT3sbrxE9kPgBSsUr755QH9DrjtbaJue7ZaNJcR0T9qevD4uCDHttUKbvoeXtgcOZJH9hH10N9wcGWI6Gngq8Eza1oLdmMzvx6NCTCfM4udPGsoEUJqOV9SSPzTF/i+kX6IFcBBw0vRCuYsL6R/XwcD/mV4oq9aNwK/XkldKcq4b0Gffz/moz60Uy0ED+tpA/5PCffsbKQHcqJZ8O3Bu93p1dwvIE4A9gafQksNRti3cE/gN4M/HiU+aBpeApbXp/AFtjx5lmWxEQ+I6qrsy7O7k34C9asl9rj2rA/rtU3dvMY/t2e7KFd7fMOL4k7BniGnPSXZYS/5RLfn8WvIJteRfp+1HfBLwNobP7O8+ydikSTEBlNamfxjQ9lHAUeMOGGLaNsS02wrNhsS1PXDsGCGtJT+mJQ+P65Yd+/jWgP5/ZWhAIabHAT/Xs/mSdRtDTImWHM3TMdPsvJZ8Ry35q7XkV9BOfA+5xWaH6UQljccEUFqDasnfAL424JG3jlOktrva7NPAeSGmfScY1+tCTM8cNa415PPAsQNPhH6D/vsAnxxiGpqEHTmg7T8v897QWzmm4cAQ0/YrNQox/WyIaUiZnp/SlZ35beCKno/cZ5zxpGkxAZTWrhMHtL0XcFaI6WlDBwkx7Qpk2jLjelp5i4MnFNc9gI+HmJ43NK4Zu5VW5mbTV9+Tus8EDh8yYC35VoYtqb8nxNQr2QgxPZVWQqWvRYtVd7dxHDCgn2nZklaDcCWnADnEtPc4g3WHd/rWmFyq3qE0VyaA0tp1GnDZgPYPBD4XYnpbiOlBKzUOMa0PMR0HfAVYeNfpPYHTQkwbJhTXvYEPh5g+0GcWp4st0P8E6yQcV0tev+kLGJK4/lmI6REDx/3YgLaPB84OMT1kuUYhpv2AT9L/2r5v1ZLLEu8dzer5PfLiENP9lnqzu6Vkf2AP4JwQ0xdCTAePsg81xLQd/Ze9vz20f2kWPAUsTccuyy2VjuCLteSbFn6glnxbiOkYhu272xL4Q1rpi08AnwEuBq6mzXI9CIjAPsDzgQcs0c864O0hpm2B13QFdseJC+BQ4IUhprOBs2kniq+k7Z9bT7te7fG0/W5Po38CMzW15I+GmE4HXtCj+dbAKSGmpw8o/nw67aR0n/p60D4vl3bX5H0KuJS2jPxA2ufuENps5BB/tdgHu2RryCzitG0D/C7w9iXe33Sp+ind6/quMPSZwLm15GuWGiDEtAXt++9E+l99+MWe7aSZMgGUpuNYJnvAYUfatWF3UUs+M8T0QVryNMR9aWVYllvK7eNVwHYhpiMW1rQbI64tgWd3r7XiSNo1cA/t0XYvWgJ+Qp+Oa8k/CDG9G/iDAfGspx36GfvgD638y18s8d7h9J+F/XuWqGvZ0/7AkrN7C7w0xPSOrqzLT3Qz3r+1xDPb0G4wOaxrewUtcb4SuJ5WBHs9rczN41n5hpKFfgx8fEB7aWZMAKW170jajQa7zmn8F9FmD39vk4/PO66Z6JK0FwNn9XzkjSGms5a7DWMTb6Yl0tuOFOB4XltLvn7TD4aYtqR/4ecv1JLH2icYYjoeeGWPpjvQ9iR+ZJOPH0nbatDHz3evSXh/LXkat4xIY1stezckjaiWfCNtxuw7cwrhOuCdm35wFcQ1M7Xks1n+WreFtgI+EGLaqmff1zGfpdbPAO9Z4r3n0r+8yXL3/vb1PvofuNmw8F+6z/OQE8+Tci3w+jmMK/ViAihtBmrJV9CWIS+d8dDXAM9YajZrjnHNw8uBy3u2/SUGJAe15H8AXj1CTKP6Fu2quqX2KvY5cQvtj4MPjxtMLfnbwGd7Nn9KiGlh8eUXAtuNG8NAtwO/WUu+esbjSr2ZAEqbiVryd2hXV31qRkN+Hdijlrxcjbh5xLXR39KWT2eim/E8jP4zVceGmPYY0P/xzCYJvBjYp5b8/cXe7OoNPrVnXyfXkofcabycpfYiLmbDgn8eXCR7TLcCh9aS+24JkObCBFDajNSSrwV+lbYf7wdTGuY24E+A3buZmaFxDb1Ka6gLgF+uJR+83InOaagln8/Sp1A3tSXwwRDT1gP6Px44kOl9Dk8DnlJLXu7qtw0D+uu7LN7HJ4D/7Nn2oBDTxn18h9L2K141wViW8h3a997pMxhLGosJoLSZqSXfWUt+L/BI4K3ADyfU9e20BCHWkl9ZSx50qnNBXDsBb2KyCeottI3/e9eS96glnzvBvod6DfDNnm13oueJ4I1qyR8DdqYlV7et0LyvbwD715IPqSXfsFSjrv7i83v2eX4tue/nYUVdYey/7tn8HnSnoGvJt9WS30k7Sf8iplOW5UbgLcAutWTLvmhNMAGUNlO15Gtrya+ila94Ea223iilOC4EXgvs0CUIQ4o8LxbXdbXk13Vx/RatXuBNyz+1qGuAM2jLrtvVkg+qJX9+nNgmoVvyPJT+ydmRIaZnDBzj6lryEbSDGH9M/4RzoRton7/9gV17Llm+hP7VI4Ys2fb1l/RfYj9i4exqLfnmWvLJteS9aDUlj6KVaBl1NvUO4Eu0GdGH15Jf020DkNaEse5ElLS2hJjuDTyRdghhJ+AhtGLPW9ESlhtoRaEvp80K/dMsylh0JzWf0MX1aFpNvY1x3d7FdQ3wXeASWlL6bwsLUN/dhZgeRrvl4jHA9rR6dVvT/tD/MW3GtdJuafl/wNe6WbW7te5u4B2Bx9J+JrYHHgzcn3aFIrQZ5utpy8iX0/ZJfrWW/INZxytJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJuttbN+8AJG2+rnp1vHPeMax1272l+P9pSRO3xbwDkCRJ0myZAEqSJN3NmABKkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRpcf8f3B5wp4Zc7mQAAAAASUVORK5CYII='

/**
 * DEFINIR NOVA SENHA — AltGruas Control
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
          <img src={logoAltGruasControl} alt="AltGruas Control" className="h-14 object-contain" />
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-white/10 overflow-hidden">
          <div className="bg-[#0E1B3B] text-white p-5 text-center border-b border-white/10">
            <h1 className="text-base font-black tracking-tight">Definir nova senha</h1>
            <p className="text-[11.5px] text-white/80 mt-1 leading-relaxed">
              Escolha uma senha nova para entrar no AltGruas Control.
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
