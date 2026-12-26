const HTML_B64 = "PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9InpoLUNOIj4KPGhlYWQ+CjxtZXRhIGNoYXJzZXQ9InV0Zi04Ij4KPG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCxpbml0aWFsLXNjYWxlPTEiPgo8dGl0bGU+5YWo55CD6IKh56Wo5oqV6LWE5Yqp5omLPC90aXRsZT4KPG1ldGEgbmFtZT0iZGVzY3JpcHRpb24iIGNvbnRlbnQ9IumdouWQkee+juiCoeOAgea4r+iCoeWSjEHogqHnmoTmnaXmupDlj6/ov73muq/ogqHnpajnoJTnqbbkuI7kvLDlgLzliIbmnpDliqnmiYvjgIIiPgo8c3R5bGU+Cjpyb290ey0tYmc6IzA3MTExZjstLXBhbmVsOiMwZDFiMmU7LS1pbms6I2VjZjRmZjstLW11dGVkOiM5ZWIxYzk7LS1saW5lOiMyMDM2NTM7LS1hY2NlbnQ6IzY3ZThmOTstLWFjY2VudDI6IzhiNWNmNjstLWdvb2Q6Izg2ZWZhY30KKntib3gtc2l6aW5nOmJvcmRlci1ib3h9Ym9keXttYXJnaW46MDtiYWNrZ3JvdW5kOnJhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgODAlIC0xMCUsIzI2M2I2YSAwLHRyYW5zcGFyZW50IDM1JSksdmFyKC0tYmcpO2NvbG9yOnZhcigtLWluayk7Zm9udC1mYW1pbHk6SW50ZXIsIk1pY3Jvc29mdCBZYUhlaSIsc3lzdGVtLXVpLHNhbnMtc2VyaWY7bGluZS1oZWlnaHQ6MS43fWF7Y29sb3I6aW5oZXJpdH0ud3JhcHttYXgtd2lkdGg6MTEwMHB4O21hcmdpbjphdXRvO3BhZGRpbmc6MCAyNHB4fS5uYXZ7ZGlzcGxheTpmbGV4O2p1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuO2FsaWduLWl0ZW1zOmNlbnRlcjtwYWRkaW5nOjIycHggMH0uYnJhbmR7ZGlzcGxheTpmbGV4O2dhcDoxMnB4O2FsaWduLWl0ZW1zOmNlbnRlcjtmb250LXdlaWdodDo3MDA7bGV0dGVyLXNwYWNpbmc6LjAyZW19Lm1hcmt7d2lkdGg6MzRweDtoZWlnaHQ6MzRweDtib3JkZXItcmFkaXVzOjExcHg7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLHZhcigtLWFjY2VudCksdmFyKC0tYWNjZW50MikpO2Rpc3BsYXk6Z3JpZDtwbGFjZS1pdGVtczpjZW50ZXI7Y29sb3I6IzA3MTExZjtmb250LXdlaWdodDo5MDB9Lm5hdiBzbWFsbHtjb2xvcjp2YXIoLS1tdXRlZCl9Lmhlcm97cGFkZGluZzo3MnB4IDAgODBweDtkaXNwbGF5OmdyaWQ7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOjEuMTVmciAuODVmcjtnYXA6NTJweDthbGlnbi1pdGVtczpjZW50ZXJ9LmV5ZWJyb3d7Y29sb3I6dmFyKC0tYWNjZW50KTtmb250LXNpemU6MTRweDtsZXR0ZXItc3BhY2luZzouMTJlbTt0ZXh0LXRyYW5zZm9ybTp1cHBlcmNhc2V9Lmhlcm8gaDF7Zm9udC1zaXplOmNsYW1wKDM4cHgsNnZ3LDcycHgpO2xpbmUtaGVpZ2h0OjEuMTttYXJnaW46MTZweCAwIDIycHg7bGV0dGVyLXNwYWNpbmc6LS4wNGVtfS5oZXJvIHB7Zm9udC1zaXplOjE4cHg7Y29sb3I6dmFyKC0tbXV0ZWQpO21heC13aWR0aDo2NTBweDttYXJnaW46MH0uY3Rhe2Rpc3BsYXk6aW5saW5lLWZsZXg7bWFyZ2luLXRvcDozMHB4O3BhZGRpbmc6MTJweCAxOHB4O2JvcmRlcjoxcHggc29saWQgIzRkZDRlODtib3JkZXItcmFkaXVzOjEwcHg7dGV4dC1kZWNvcmF0aW9uOm5vbmU7Y29sb3I6IzA2MjAyYjtiYWNrZ3JvdW5kOnZhcigtLWFjY2VudCk7Zm9udC13ZWlnaHQ6NzAwfS5zaWduYWx7cGFkZGluZzoyNHB4O2JvcmRlcjoxcHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czoyMHB4O2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDE4MGRlZyxyZ2JhKDE4LDM3LDYzLC45KSxyZ2JhKDEwLDIzLDQwLC44NSkpO2JveC1zaGFkb3c6MCAyMHB4IDcwcHggcmdiYSgwLDAsMCwuMjUpfS5zaWduYWwgaDN7bWFyZ2luOjAgMCAxNHB4O2ZvbnQtc2l6ZToxNnB4fS5iYXJze2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczplbmQ7Z2FwOjlweDtoZWlnaHQ6MTUwcHg7cGFkZGluZzoxNHB4IDA7Ym9yZGVyLWJvdHRvbToxcHggc29saWQgdmFyKC0tbGluZSl9LmJhcntmbGV4OjE7Ym9yZGVyLXJhZGl1czo2cHggNnB4IDAgMDtiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxODBkZWcsdmFyKC0tYWNjZW50KSx2YXIoLS1hY2NlbnQyKSk7b3BhY2l0eTouOX0uc2lnbmFsIGZvb3RlcntkaXNwbGF5OmZsZXg7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47cGFkZGluZy10b3A6MTRweDtjb2xvcjp2YXIoLS1tdXRlZCk7Zm9udC1zaXplOjEzcHh9LnNlY3Rpb257cGFkZGluZzo3MnB4IDA7Ym9yZGVyLXRvcDoxcHggc29saWQgcmdiYSgzMiw1NCw4MywuNyl9LnNlY3Rpb24gaDJ7Zm9udC1zaXplOjMycHg7bWFyZ2luOjAgMCAxMnB4fS5sZWFke2NvbG9yOnZhcigtLW11dGVkKTttYXgtd2lkdGg6NzIwcHh9LmdyaWR7ZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczpyZXBlYXQoMywxZnIpO2dhcDoxNnB4O21hcmdpbi10b3A6MzBweH0uY2FyZHtiYWNrZ3JvdW5kOnZhcigtLXBhbmVsKTtib3JkZXI6MXB4IHNvbGlkIHZhcigtLWxpbmUpO2JvcmRlci1yYWRpdXM6MTZweDtwYWRkaW5nOjI0cHh9LmNhcmQgLmljb257Zm9udC1zaXplOjIzcHh9LmNhcmQgaDN7bWFyZ2luOjEycHggMCA4cHg7Zm9udC1zaXplOjE5cHh9LmNhcmQgcHttYXJnaW46MDtjb2xvcjp2YXIoLS1tdXRlZCk7Zm9udC1zaXplOjE1cHh9LnN0ZXBze2Rpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLWNvbHVtbnM6cmVwZWF0KDQsMWZyKTtnYXA6MTJweDttYXJnaW4tdG9wOjI4cHh9LnN0ZXB7cGFkZGluZzoyMHB4O2JvcmRlci1sZWZ0OjJweCBzb2xpZCB2YXIoLS1hY2NlbnQyKTtiYWNrZ3JvdW5kOnJnYmEoMTMsMjcsNDYsLjcpfS5zdGVwIGJ7Y29sb3I6dmFyKC0tYWNjZW50KTtmb250LXNpemU6MTNweH0uc3RlcCBoM3tmb250LXNpemU6MTdweDttYXJnaW46OHB4IDB9LnN0ZXAgcHttYXJnaW46MDtjb2xvcjp2YXIoLS1tdXRlZCk7Zm9udC1zaXplOjE0cHh9Lm5vdGV7ZGlzcGxheTpmbGV4O2dhcDoxMnB4O2FsaWduLWl0ZW1zOmZsZXgtc3RhcnQ7cGFkZGluZzoxOHB4O2JhY2tncm91bmQ6cmdiYSgxMzQsMjM5LDE3MiwuMDYpO2JvcmRlcjoxcHggc29saWQgcmdiYSgxMzQsMjM5LDE3MiwuMjUpO2JvcmRlci1yYWRpdXM6MTRweDtjb2xvcjojYzlmOGQ3O21hcmdpbi10b3A6MjZweH0uZm9vdGVye3BhZGRpbmc6MzRweCAwIDUycHg7Y29sb3I6dmFyKC0tbXV0ZWQpO2ZvbnQtc2l6ZToxM3B4O2Rpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjtnYXA6MjBweH1AbWVkaWEobWF4LXdpZHRoOjc2MHB4KXsuaGVyb3tncmlkLXRlbXBsYXRlLWNvbHVtbnM6MWZyO3BhZGRpbmctdG9wOjQ0cHh9LmdyaWQsLnN0ZXBze2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnJ9Lmhlcm8gaDF7Zm9udC1zaXplOjQ1cHh9LmZvb3RlcntkaXNwbGF5OmJsb2NrfS5mb290ZXIgc3BhbntkaXNwbGF5OmJsb2NrO21hcmdpbi10b3A6OHB4fX0KPC9zdHlsZT4KPHN0eWxlPi5jdGEtcm93e2Rpc3BsYXk6ZmxleDtnYXA6MTJweDtmbGV4LXdyYXA6d3JhcH0uY3RhLnNlY29uZGFyeXtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2JvcmRlcjoxcHggc29saWQgIzM5NTA2Zjtjb2xvcjojZGNlOWY3fTwvc3R5bGU+PHN0eWxlPi5yZXNlYXJjaC1ib3h7ZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgMS4yZnI7Z2FwOjE4cHg7YWxpZ24taXRlbXM6c3RhcnQ7bWFyZ2luLXRvcDoyOHB4fS5yZXNlYXJjaC1mb3Jte2JhY2tncm91bmQ6dmFyKC0tcGFuZWwpO2JvcmRlcjoxcHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czoxNnB4O3BhZGRpbmc6MjJweH0ucmVzZWFyY2gtZm9ybSBsYWJlbHtkaXNwbGF5OmJsb2NrO2NvbG9yOnZhcigtLW11dGVkKTtmb250LXNpemU6MTNweDttYXJnaW46MCAwIDZweH0ucmVzZWFyY2gtZm9ybSBpbnB1dCwucmVzZWFyY2gtZm9ybSBzZWxlY3R7d2lkdGg6MTAwJTtib3gtc2l6aW5nOmJvcmRlci1ib3g7YmFja2dyb3VuZDojMDkxNzI3O2NvbG9yOnZhcigtLWluayk7Ym9yZGVyOjFweCBzb2xpZCAjMmE0NTY3O2JvcmRlci1yYWRpdXM6OXB4O3BhZGRpbmc6MTFweCAxMnB4O21hcmdpbi1ib3R0b206MTRweDtmb250OmluaGVyaXR9LnJlc2VhcmNoLWZvcm0gYnV0dG9ue2JvcmRlcjowO2JvcmRlci1yYWRpdXM6MTBweDtwYWRkaW5nOjEycHggMTZweDtiYWNrZ3JvdW5kOnZhcigtLWFjY2VudCk7Y29sb3I6IzA2MjAyYjtmb250LXdlaWdodDo4MDA7Y3Vyc29yOnBvaW50ZXJ9LnJlc2VhcmNoLWZvcm0gYnV0dG9uOmRpc2FibGVke29wYWNpdHk6LjY7Y3Vyc29yOndhaXR9LnJlc2VhcmNoLXJlc3VsdHttaW4taGVpZ2h0OjI2MHB4O2JhY2tncm91bmQ6IzA5MTcyNztib3JkZXI6MXB4IHNvbGlkIHZhcigtLWxpbmUpO2JvcmRlci1yYWRpdXM6MTZweDtwYWRkaW5nOjIycHg7Y29sb3I6I2RjZTlmN30ucmVzZWFyY2gtcmVzdWx0IGgze21hcmdpbjoxOHB4IDAgOHB4O2NvbG9yOiM2N2U4Zjk7Zm9udC1zaXplOjE5cHh9LnJlc2VhcmNoLXJlc3VsdCBoMzpmaXJzdC1jaGlsZHttYXJnaW4tdG9wOjB9LnJlc2VhcmNoLXJlc3VsdCBwe21hcmdpbjo4cHggMDtjb2xvcjojZGNlOWY3fS5yZXNlYXJjaC1yZXN1bHQgdWx7bWFyZ2luOjhweCAwIDEycHg7cGFkZGluZy1sZWZ0OjIycHh9LnJlc2VhcmNoLXJlc3VsdCBsaXttYXJnaW46NXB4IDA7Y29sb3I6I2RjZTlmN30ucmVzZWFyY2gtcmVzdWx0IC5mb2N1cy1saW5le2NvbG9yOiNmN2M4NzM7Zm9udC13ZWlnaHQ6NjAwfS5yZXNlYXJjaC1yZXN1bHQgLmRhdGEtbGluZXtjb2xvcjojYThkOGZmfS5yZXNlYXJjaC1yZXN1bHQgLnNvdXJjZS1saW5le2NvbG9yOiNkOGU4ZmY7YmFja2dyb3VuZDojMTAyNjNiO2JvcmRlci1sZWZ0OjNweCBzb2xpZCAjNjdlOGY5O3BhZGRpbmc6OHB4IDEwcHg7Ym9yZGVyLXJhZGl1czo2cHh9LnJlc2VhcmNoLXJlc3VsdCBhe2NvbG9yOiM2N2U4Zjk7dGV4dC1kZWNvcmF0aW9uOnVuZGVybGluZTt3b3JkLWJyZWFrOmJyZWFrLWFsbH0ucmVzZWFyY2gtbm90ZXtjb2xvcjp2YXIoLS1tdXRlZCk7Zm9udC1zaXplOjEzcHg7bWFyZ2luLXRvcDoxMnB4fUBtZWRpYShtYXgtd2lkdGg6NzYwcHgpey5yZXNlYXJjaC1ib3h7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOjFmcn19PC9zdHlsZT48L2hlYWQ+Cjxib2R5Pgo8aGVhZGVyIGNsYXNzPSJ3cmFwIG5hdiI+PGRpdiBjbGFzcz0iYnJhbmQiPjxzcGFuIGNsYXNzPSJtYXJrIj5HPC9zcGFuPjxzcGFuPuWFqOeQg+iCoeelqOaKlei1hOWKqeaJizwvc3Bhbj48L2Rpdj48c21hbGw+R2xvYmFsIEVxdWl0eSBSZXNlYXJjaCDCtyB2MC4xLjA8L3NtYWxsPjwvaGVhZGVyPgo8bWFpbj4KPHNlY3Rpb24gY2xhc3M9IndyYXAgaGVybyI+PGRpdj48ZGl2IGNsYXNzPSJleWVicm93Ij5Tb3VyY2UtZGlzY2lwbGluZWQgZXF1aXR5IHJlc2VhcmNoPC9kaXY+PGgxPuaKiuWFrOW8gOS/oeaBr++8jOaVtOeQhuaIkOWPr+aguOmqjOeahOaKlei1hOeglOeptuOAgjwvaDE+PHA+6Z2i5ZCR576O6IKh44CB5riv6IKh5ZKMQeiCoe+8jOezu+e7n+aLhuino+WFrOWPuOWfuuacrOmdouOAgei0ouWKoei0qOmHj+OAgeS8sOWAvOaDheaZr+OAgeWCrOWMluWJguS4jumjjumZqeOAguavj+S4quWFs+mUruWIpOaWremDveWwvemHj+WbnuWIsOS4gOaJi+aKq+mcsuWSjOaYjuehrueahOaVsOaNruWPo+W+hOOAgjwvcD48ZGl2IGNsYXNzPSJjdGEtcm93Ij48YSBjbGFzcz0iY3RhIiBocmVmPSIvb3Blbi8iPueri+WNs+aJk+W8gOaPkuS7tjwvYT48YSBjbGFzcz0iY3RhIHNlY29uZGFyeSIgaHJlZj0iI21ldGhvZCI+5LqG6Kej56CU56m25pa55rOVPC9hPjwvZGl2PjwvZGl2PjxkaXYgY2xhc3M9InNpZ25hbCI+PGgzPueglOeptui+k+WHuue7k+aehDwvaDM+PGRpdiBjbGFzcz0iYmFycyI+PGkgY2xhc3M9ImJhciIgc3R5bGU9ImhlaWdodDo0MiUiPjwvaT48aSBjbGFzcz0iYmFyIiBzdHlsZT0iaGVpZ2h0OjY4JSI+PC9pPjxpIGNsYXNzPSJiYXIiIHN0eWxlPSJoZWlnaHQ6NTQlIj48L2k+PGkgY2xhc3M9ImJhciIgc3R5bGU9ImhlaWdodDo4MiUiPjwvaT48aSBjbGFzcz0iYmFyIiBzdHlsZT0iaGVpZ2h0OjY2JSI+PC9pPjxpIGNsYXNzPSJiYXIiIHN0eWxlPSJoZWlnaHQ6OTMlIj48L2k+PC9kaXY+PGZvb3Rlcj48c3Bhbj7kuovlrp4gwrcg5YGH6K6+IMK3IOingueCuTwvc3Bhbj48c3Bhbj7lj6/ov73muq88L3NwYW4+PC9mb290ZXI+PC9kaXY+PC9zZWN0aW9uPgo8c2VjdGlvbiBjbGFzcz0ic2VjdGlvbiIgaWQ9IndlYi1yZXNlYXJjaCI+PGRpdiBjbGFzcz0id3JhcCI+PGgyPuaXoOmcgOeZu+W9leeahOe9kemhteeglOeptjwvaDI+PHAgY2xhc3M9ImxlYWQiPuWPqumcgOi+k+WFpeWFrOWPuOaIluivgeWIuOS7o+egge+8jOezu+e7n+S8muiHquWKqOWujOaIkOS4gOS7veWujOaVtOeglOeptu+8jOimhuebluWfuuacrOmdouOAgei0ouWKoei0qOmHj+OAgeS8sOWAvOaDheaZr+OAgeWCrOWMluWJguOAgemjjumZqeWSjOW+heaguOWunuadpea6kOOAgjwvcD48ZGl2IGNsYXNzPSJyZXNlYXJjaC1ib3giPjxmb3JtIGNsYXNzPSJyZXNlYXJjaC1mb3JtIiBpZD0icmVzZWFyY2gtZm9ybSI+PGxhYmVsIGZvcj0ic2VjdXJpdHkiPuWFrOWPuOWQjeensOaIluivgeWIuOS7o+eggTwvbGFiZWw+PGlucHV0IGlkPSJzZWN1cml0eSIgbmFtZT0ic2VjdXJpdHkiIHBsYWNlaG9sZGVyPSLkvovlpoLvvJrls6jnnInlsbFB77yIMDAwODg4LlNa77yJIiByZXF1aXJlZCBtYXhsZW5ndGg9IjE2MCI+PGxhYmVsIGZvcj0ibWFya2V0Ij7luILlnLo8L2xhYmVsPjxzZWxlY3QgaWQ9Im1hcmtldCIgbmFtZT0ibWFya2V0Ij48b3B0aW9uIHZhbHVlPSJB6IKhIj5B6IKhPC9vcHRpb24+PG9wdGlvbiB2YWx1ZT0i5riv6IKhIj7muK/ogqE8L29wdGlvbj48b3B0aW9uIHZhbHVlPSLnvo7ogqEiPue+juiCoTwvb3B0aW9uPjxvcHRpb24gdmFsdWU9IkVURi/mjIfmlbAiPkVURi/mjIfmlbA8L29wdGlvbj48b3B0aW9uIHZhbHVlPSLmnKrmjIflrpoiPuacquaMh+Wumjwvb3B0aW9uPjwvc2VsZWN0PjxidXR0b24gaWQ9InJlc2VhcmNoLXN1Ym1pdCIgdHlwZT0ic3VibWl0Ij7oh6rliqjlrozmiJDlhajpg6jnoJTnqbY8L2J1dHRvbj48cCBjbGFzcz0icmVzZWFyY2gtbm90ZSI+57O757uf5Lya6Ieq5Yqo5YiG5p6Q5YWo6YOo56CU56m257u05bqm44CCQeiCoeS8muS8mOWFiOivu+WPluW3qOa9rui1hOiur+WumOaWuee7k+aehOWMlui0ouaKpeWSjOW5tOaKpeebtOmTvuOAguWGheWuueS7heS+m+WPguiAg++8jOS4jeaehOaIkOS4quaAp+WMluaKlei1hOW7uuiuruOAguavj+S4qiBJUCDmr4/liIbpkp/mnIDlpJrmj5DkuqQgOCDmrKHjgII8L3A+PC9mb3JtPjxkaXYgY2xhc3M9InJlc2VhcmNoLXJlc3VsdCIgaWQ9InJlc2VhcmNoLXJlc3VsdCI+6L6T5YWl5YWs5Y+45oiW6K+B5Yi45Luj56CB5ZCO77yM57O757uf5Lya6Ieq5Yqo55Sf5oiQ5a6M5pW056CU56m244CCPC9kaXY+PC9kaXY+PC9kaXY+PC9zZWN0aW9uPjxzZWN0aW9uIGNsYXNzPSJzZWN0aW9uIj48ZGl2IGNsYXNzPSJ3cmFwIj48aDI+5LiT5rOo5YWt5Liq56CU56m257u05bqmPC9oMj48cCBjbGFzcz0ibGVhZCI+5LuO5YWs5Y+45piv6LCB5byA5aeL77yM6YCQ5q2l5Zue562U5Lia5Yqh5piv5ZCm5LyY6LSo44CB5aKe6ZW/5piv5ZCm55yf5a6e44CB546w6YeR5rWB5piv5ZCm5Yy56YWN44CB5Lu35qC85piv5ZCm5ZCI55CG77yM5Lul5Y+K5LuA5LmI5LqL5Lu25Lya5pS55Y+Y5Yik5pat44CCPC9wPjxkaXYgY2xhc3M9ImdyaWQiPjxhcnRpY2xlIGNsYXNzPSJjYXJkIj48ZGl2IGNsYXNzPSJpY29uIj7il4g8L2Rpdj48aDM+5YWs5Y+45LiO5Lia5YqhPC9oMz48cD7morPnkIbmlLblhaXliIbpg6jjgIHlnLDljLrnu5PmnoTjgIHllYbkuJrmqKHlvI/jgIHlrqLmiLfkuI7kvpvlupTllYbpm4bkuK3luqbjgII8L3A+PC9hcnRpY2xlPjxhcnRpY2xlIGNsYXNzPSJjYXJkIj48ZGl2IGNsYXNzPSJpY29uIj7ihpc8L2Rpdj48aDM+6LSi5Yqh6LSo6YePPC9oMz48cD7lhbPms6jmlLblhaXjgIHliKnmtqbnjofjgIHnu4/okKXnjrDph5HmtYHjgIHotYTmnKzlvIDmlK/jgIFST0XlkozotYTkuqfotJ/lgLrooajpn6fmgKfjgII8L3A+PC9hcnRpY2xlPjxhcnRpY2xlIGNsYXNzPSJjYXJkIj48ZGl2IGNsYXNzPSJpY29uIj7il448L2Rpdj48aDM+5Lyw5YC85oOF5pmvPC9oMz48cD7nu5PlkIjlj6/mr5Tlhazlj7jjgIHljoblj7LljLrpl7TjgIFEQ0bmiJbliIbpg6jkvLDlgLzvvIzljLrliIbmgrLop4LjgIHln7rlh4blkozkuZDop4LlgYforr7jgII8L3A+PC9hcnRpY2xlPjxhcnRpY2xlIGNsYXNzPSJjYXJkIj48ZGl2IGNsYXNzPSJpY29uIj7inKY8L2Rpdj48aDM+56ue5LqJ5LyY5Yq/PC9oMz48cD7or4bliKvlk4HniYzjgIHmiJDmnKzjgIHop4TmqKHjgIHnvZHnu5zmlYjlupTjgIHotYTmupDnpoDotYvlkoznm5HnrqHniYznhafnrYnkvJjlir/mnaXmupDjgII8L3A+PC9hcnRpY2xlPjxhcnRpY2xlIGNsYXNzPSJjYXJkIj48ZGl2IGNsYXNzPSJpY29uIj7ijIE8L2Rpdj48aDM+5YKs5YyW5YmCPC9oMz48cD7liJflh7rmnKrmnaU26IezMjTkuKrmnIjlj6/ku6Xpqozor4HnmoTkuqflk4HjgIHkuqfog73jgIHmlL/nrZbjgIHotYTmnKzphY3nva7miJbotKLmiqXkuovku7bjgII8L3A+PC9hcnRpY2xlPjxhcnRpY2xlIGNsYXNzPSJjYXJkIj48ZGl2IGNsYXNzPSJpY29uIj7ilrM8L2Rpdj48aDM+6aOO6Zmp5LiO5Y+N6K+BPC9oMz48cD7mmI7noa7lk6rkupvmjIfmoIfmgbbljJbkvJrmjqjnv7vmipXotYTorrrngrnvvIzku6Xlj4rkuIvkuIDmraXlupTor6Xot5/ouKrku4DkuYjjgII8L3A+PC9hcnRpY2xlPjwvZGl2PjwvZGl2Pjwvc2VjdGlvbj4KPHNlY3Rpb24gY2xhc3M9InNlY3Rpb24iIGlkPSJtZXRob2QiPjxkaXYgY2xhc3M9IndyYXAiPjxoMj7noJTnqbbmlrnms5U8L2gyPjxwIGNsYXNzPSJsZWFkIj7kv53mjIHlj6PlvoTkuIDoh7TvvIzpgb/lhY3miormqKHlnovlgYforr7lhpnmiJDlhazlj7jkuovlrp7vvIzkuZ/kuI3miornvLrlpLHmlbDmja7ljIXoo4XmiJDlrp7ml7booYzmg4XjgII8L3A+PGRpdiBjbGFzcz0ic3RlcHMiPjxkaXYgY2xhc3M9InN0ZXAiPjxiPjAxPC9iPjxoMz7noa7orqTor4HliLjouqvku708L2gzPjxwPuaguOWvueS7o+eggeOAgeS6pOaYk+aJgOOAgeaKpeWRiuacn+OAgeW4geenjeWSjOiCoeacrOWPo+W+hOOAgjwvcD48L2Rpdj48ZGl2IGNsYXNzPSJzdGVwIj48Yj4wMjwvYj48aDM+5LyY5YWI5LiA5omL5oqr6ZyyPC9oMz48cD7kvJjlhYjlubTmiqXjgIHlraPmiqXjgIHkuJrnu6nlhazlkYrjgIHnm5HnrqHmlofku7blkozkuqTmmJPmiYDotYTmlpnjgII8L3A+PC9kaXY+PGRpdiBjbGFzcz0ic3RlcCI+PGI+MDM8L2I+PGgzPuW7uueri+S8sOWAvOahhuaetjwvaDM+PHA+5YaZ5piO5aKe6ZW/44CB5Yip5ram546H44CB5oqY546w546H44CB57uI5YC85ZKM5YeA5YC65Yqh562J5YWz6ZSu5YGH6K6+44CCPC9wPjwvZGl2PjxkaXYgY2xhc3M9InN0ZXAiPjxiPjA0PC9iPjxoMz7nu5nlh7rlj43or4HmnaHku7Y8L2gzPjxwPuiusOW9leS8muaUueWPmOe7k+iuuueahOS6i+S7tuOAgemYiOWAvOWSjOWQjue7remqjOivgeiuoeWIkuOAgjwvcD48L2Rpdj48L2Rpdj48ZGl2IGNsYXNzPSJub3RlIj48c3Bhbj7inJM8L3NwYW4+PHNwYW4+6L+Z5piv56CU56m25YiG5p6Q5bel5YW377yM5LiN5piv5oyB54mM5oqV6LWE6aG+6Zeu44CC5YaF5a655LiN5p6E5oiQ5Liq5oCn5YyW5oqV6LWE5bu66K6u44CB5pS255uK5om/6K+65oiW5Lqk5piT5oyH5Luk44CCPC9zcGFuPjwvZGl2PjwvZGl2Pjwvc2VjdGlvbj4KPC9tYWluPgo8Zm9vdGVyIGNsYXNzPSJ3cmFwIGZvb3RlciI+PHNwYW4+5YWo55CD6IKh56Wo5oqV6LWE5Yqp5omLPC9zcGFuPjxzcGFuPkNyZWF0ZWQgYnkg5Lqm5YehIOi0uiDCtyBGaW5hbmNlIHJlc2VhcmNoIHdvcmtmbG93IMK3IDxhIGhyZWY9Ii9zdXBwb3J0LyI+5pSv5oyBPC9hPiDCtyA8YSBocmVmPSIvcHJpdmFjeS8iPumakOengeaUv+etljwvYT4gwrcgPGEgaHJlZj0iL3Rlcm1zLyI+5L2/55So5p2h5qy+PC9hPiDCtyA8YSBocmVmPSIvZG93bmxvYWRzL2dsb2JhbC1lcXVpdHktaW52ZXN0bWVudC1hc3Npc3RhbnQtcHVibGljLXN1Ym1pc3Npb24uemlwIj7lhazlvIDmj5DkuqQgWklQPC9hPjwvc3Bhbj48L2Zvb3Rlcj4KPHNjcmlwdD5jb25zdCBmb3JtPWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJyZXNlYXJjaC1mb3JtIik7Y29uc3QgcmVzdWx0Qm94PWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJyZXNlYXJjaC1yZXN1bHQiKTtjb25zdCBzdWJtaXRCdXR0b249ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoInJlc2VhcmNoLXN1Ym1pdCIpO2NvbnN0IGVzY2FwZUh0bWw9KHZhbHVlKT0+U3RyaW5nKHZhbHVlKS5yZXBsYWNlKC9bJjw+IiddL2csKGNoYXIpPT4oeyImIjoiJmFtcDsiLCI8IjoiJmx0OyIsIj4iOiImZ3Q7IiwiXCIiOiImcXVvdDsiLCInIjoiJiMzOTsifVtjaGFyXSkpO2NvbnN0IHJlbmRlcklubGluZT0odmFsdWUpPT5lc2NhcGVIdG1sKHZhbHVlKS5yZXBsYWNlKC9odHRwcz86XC9cL1teXHM8XSsvZywodXJsKT0+IjxhIGhyZWY9XCIiK3VybCsiXCIgdGFyZ2V0PVwiX2JsYW5rXCIgcmVsPVwibm9vcGVuZXIgbm9yZWZlcnJlclwiPiIrdXJsKyI8L2E+Iik7Y29uc3QgZm9ybWF0UmVzZWFyY2g9KHRleHQpPT57Y29uc3QgbGluZXM9U3RyaW5nKHRleHR8fCIiKS5yZXBsYWNlKC9cKlwqL2csIiIpLnNwbGl0KC9ccj9cbi8pO2xldCBodG1sPSIiLGluTGlzdD1mYWxzZTtjb25zdCBjbG9zZUxpc3Q9KCk9PntpZihpbkxpc3Qpe2h0bWwrPSI8L3VsPiI7aW5MaXN0PWZhbHNlfX07Zm9yKGNvbnN0IHJhdyBvZiBsaW5lcyl7bGV0IGxpbmU9cmF3LnRyaW0oKS5yZXBsYWNlKC9eI3sxLDZ9XHMqLywiIikucmVwbGFjZSgvXCorL2csIiIpO2lmKCFsaW5lKXtjbG9zZUxpc3QoKTtjb250aW51ZX1jb25zdCBoZWFkaW5nPS9eKD86XGQrW1wu44CBKV1ccyopPyhbXu+8mjpdezIsNDB9KVvvvJo6XT8kLy50ZXN0KGxpbmUpJiYoL14oPzpcZCtbXC7jgIEpXVxzKik/KOivgeWIuOi6q+S7vXzmipXotYTmkZjopoF85Lia5Yqh5qaC5Ya1fOS4muWKoei0qOmHj3znq57kuonkvJjlir986LSi5Yqh6LSo6YePfOi0ouaKpeaguOafpXzkvLDlgLx85YKs5YyW5YmCfOS4u+imgemjjumZqXzlj43or4HmnaHku7Z857uT6K66fOebkea1i+a4heWNlXzpnIDopoHov5vkuIDmraXmoLjlrp585pWw5o2u6L6555WMKS8udGVzdChsaW5lKSk7aWYoaGVhZGluZyl7Y2xvc2VMaXN0KCk7aHRtbCs9IjxoMz4iK3JlbmRlcklubGluZShsaW5lKSsiPC9oMz4iO2NvbnRpbnVlfWNvbnN0IGJ1bGxldD0vXig/Olst4oCiXVxzK3xcKlxzKykvLnRlc3QobGluZSk7aWYoYnVsbGV0KXtpZighaW5MaXN0KXtodG1sKz0iPHVsPiI7aW5MaXN0PXRydWV9bGluZT1saW5lLnJlcGxhY2UoL14oPzpbLeKAol1ccyt8XCpccyspLywiIik7Y29uc3QgY2xzPS8o6aOO6ZmpfOS8sOWAvHzlgqzljJbliYJ85YWz6ZSufOe7k+iuunzmnKrmoLjlrp586ZyA6KaB5qC45a6eKS8udGVzdChsaW5lKT8iIGNsYXNzPVwiZm9jdXMtbGluZVwiIjoiIjtodG1sKz0iPGxpIitjbHMrIj4iK3JlbmRlcklubGluZShsaW5lKSsiPC9saT4iO2NvbnRpbnVlfWNsb3NlTGlzdCgpO2NvbnN0IGNscz0vKOaKpeWRiuacn++8mnzmlbDmja7ml6XmnJ/vvJp85p2l5rqQ6ZO+5o6l77yafOaguOmqjOeKtuaAge+8mikvLnRlc3QobGluZSk/IiBjbGFzcz1cInNvdXJjZS1saW5lXCIiOi8o6aOO6ZmpfOS8sOWAvHzlgqzljJbliYJ85YWz6ZSu57uT6K66fOacquaguOWunnzpnIDopoHmoLjlrp585pWw5o2u6L6555WMKS8udGVzdChsaW5lKT8iIGNsYXNzPVwiZm9jdXMtbGluZVwiIjovKOaUtuWFpXzliKnmtqZ8546w6YeR5rWBfOi1hOacrOW8gOaUr3zotYTkuqfotJ/lgLrooah85a6h6K6h5oSP6KeBKS8udGVzdChsaW5lKT8iIGNsYXNzPVwiZGF0YS1saW5lXCIiOiIiO2h0bWwrPSI8cCIrY2xzKyI+IityZW5kZXJJbmxpbmUobGluZSkrIjwvcD4ifWNsb3NlTGlzdCgpO3JldHVybiBodG1sfTtmb3JtLmFkZEV2ZW50TGlzdGVuZXIoInN1Ym1pdCIsYXN5bmMoZXZlbnQpPT57ZXZlbnQucHJldmVudERlZmF1bHQoKTtzdWJtaXRCdXR0b24uZGlzYWJsZWQ9dHJ1ZTtzdWJtaXRCdXR0b24udGV4dENvbnRlbnQ9IuWujOaVtOWIhuaekOS4reKApiI7cmVzdWx0Qm94LnRleHRDb250ZW50PSLmraPlnKjoh6rliqjopobnm5blhajpg6jnoJTnqbbnu7TluqbvvIzor7fnqI3lgJnjgIIiO2NvbnN0IHBheWxvYWQ9e3NlY3VyaXR5OmZvcm0uc2VjdXJpdHkudmFsdWUsbWFya2V0OmZvcm0ubWFya2V0LnZhbHVlfTt0cnl7Y29uc3QgcmVzcG9uc2U9YXdhaXQgZmV0Y2goIi9hcGkvcmVzZWFyY2giLHttZXRob2Q6IlBPU1QiLGhlYWRlcnM6eyJDb250ZW50LVR5cGUiOiJhcHBsaWNhdGlvbi9qc29uIn0sYm9keTpKU09OLnN0cmluZ2lmeShwYXlsb2FkKX0pO2NvbnN0IGRhdGE9YXdhaXQgcmVzcG9uc2UuanNvbigpO2lmKCFyZXNwb25zZS5vayl0aHJvdyBuZXcgRXJyb3IoZGF0YS5lcnJvcnx8IuacjeWKoeaaguaXtuS4jeWPr+eUqCIpO3Jlc3VsdEJveC5pbm5lckhUTUw9Zm9ybWF0UmVzZWFyY2goZGF0YS5hbnN3ZXJ8fCLmsqHmnInnlJ/miJDnu5PmnpzjgIIiKX1jYXRjaChlcnJvcil7cmVzdWx0Qm94LnRleHRDb250ZW50PWVycm9yLm1lc3NhZ2V8fCLmnI3liqHmmoLml7bkuI3lj6/nlKjvvIzor7fnqI3lkI7ph43or5XjgIIifWZpbmFsbHl7c3VibWl0QnV0dG9uLmRpc2FibGVkPWZhbHNlO3N1Ym1pdEJ1dHRvbi50ZXh0Q29udGVudD0i6Ieq5Yqo5a6M5oiQ5YWo6YOo56CU56m2In19KTs8L3NjcmlwdD48L2JvZHk+CjwvaHRtbD4NCg0KDQoNCg0KDQo=";
const CNINFO_ORIGIN = "https://www.cninfo.com.cn";
const CNINFO_DATA = CNINFO_ORIGIN + "/data20";

function page() {
  return new TextDecoder().decode(Uint8Array.from(atob(HTML_B64), c => c.charCodeAt(0)));
}

async function fetchOfficialJson(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(url, {
      ...options,
      headers: { accept: "application/json,text/plain,*/*", ...(options.headers || {}) },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("official source " + response.status);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

function number(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function fmt(value, digits = 4) {
  const n = number(value);
  return n === null ? String(value ?? "未取得") : n.toLocaleString("zh-CN", { maximumFractionDigits: digits });
}

function annualPairs(row) {
  return Object.entries(row || {})
    .filter(([key, value]) => /^\d{4}$/.test(key) && number(value) !== null)
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .slice(0, 3);
}

function reportMeta(pairs, sourceUrl, verified = "已从巨潮资讯官方接口获取") {
  const dates = pairs.map(([year]) => year + "-12-31");
  return "报告期：" + dates.join("、") + "；数据日期：" + dates.join("、") + "；来源链接：" + sourceUrl + "；核验状态：" + verified + "。";
}

function metricLine(label, row, unit, sourceUrl) {
  const pairs = annualPairs(row);
  if (!pairs.length) return "- " + label + "：未取得；报告期：未取得；数据日期：未取得；来源链接：未检索；核验状态：未核实。";
  const values = pairs.map(([year, value]) => year + "年度=" + fmt(value) + unit).join("；");
  return "- " + label + "：" + values + "；" + reportMeta(pairs, sourceUrl);
}

function findRow(rows, name) {
  return (rows || []).find(item => item && item.index === name);
}

function indicatorRow(rows, key) {
  return Object.fromEntries((rows || []).map(row => [String(row.ENDDATE || "").slice(0, 4), row[key]]));
}

async function resolveAshare(security) {
  const raw = String(security || "");
  let code = raw.match(/(?<!\d)\d{6}(?!\d)/)?.[0] || "";
  let match = null;
  if (!code) {
    const result = await fetchOfficialJson(CNINFO_ORIGIN + "/new/information/topSearch/query?keyWord=" + encodeURIComponent(raw) + "&maxNum=10", { method: "POST" });
    const candidates = Array.isArray(result) ? result : [];
    match = candidates.find(item => item.category === "A股" && item.delisted !== "true" && /^\d{6}$/.test(item.code || ""));
    code = match?.code || "";
  }
  if (!code) return null;
  if (!match) {
    try {
      const result = await fetchOfficialJson(CNINFO_ORIGIN + "/new/information/topSearch/query?keyWord=" + encodeURIComponent(code) + "&maxNum=10", { method: "POST" });
      match = (Array.isArray(result) ? result : []).find(item => item.category === "A股" && item.code === code);
    } catch {}
  }
  const infoUrl = CNINFO_DATA + "/companyOverview/getCompanyInfo?scode=" + code;
  const info = await fetchOfficialJson(infoUrl);
  const record = info?.data?.records?.[0];
  if (!record) return null;
  return {
    code,
    name: record.SECNAME || match?.zwjc || raw,
    sign: record.F002N,
    orgId: record.ORGID || record.orgId || match?.orgId || ("gss" + (code.startsWith("6") ? "h" : "z") + code.padStart(7, "0")),
    infoUrl,
    plate: code.startsWith("6") ? "sse" : "szse",
  };
}

async function fetchAnnualReportLinks(asset) {
  if (!asset?.orgId) return [];
  const form = new URLSearchParams({
    stock: asset.code + "," + asset.orgId,
    tabName: "fulltext", pageSize: "30", pageNum: "1", column: asset.plate,
    category: "category_ndbg_szsh", plate: "", seDate: "", searchkey: "", secid: "", sortName: "", sortType: "", isHLtitle: "true",
  });
  const result = await fetchOfficialJson(CNINFO_ORIGIN + "/new/hisAnnouncement/query", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded;charset=UTF-8" },
    body: form,
  });
  return (result?.announcements || [])
    .filter(item => /年度报告$/.test(item.announcementTitle || "") && !/摘要/.test(item.announcementTitle || ""))
    .slice(0, 3)
    .map(item => ({
      title: item.announcementTitle,
      date: item.announcementTime ? new Date(item.announcementTime).toISOString().slice(0, 10) : "未提供",
      url: item.adjunctUrl ? "https://static.cninfo.com.cn/" + item.adjunctUrl : "",
    }))
    .filter(item => item.url);
}

function latestValue(row) {
  const pairs = annualPairs(row);
  return pairs.length ? number(pairs[0][1]) : null;
}

function trend(row) {
  const pairs = annualPairs(row).reverse();
  if (pairs.length < 2) return "趋势无法判断";
  const first = number(pairs[0][1]);
  const last = number(pairs[pairs.length - 1][1]);
  if (first === null || last === null || first === 0) return "趋势无法判断";
  const change = (last / first - 1) * 100;
  return (change >= 0 ? "上升" : "下降") + "，区间变化约" + fmt(change, 2) + "%";
}

function lineValue(row, label, unit, source) {
  const pairs = annualPairs(row);
  return pairs.length ? label + "最新值=" + fmt(pairs[0][1]) + unit + "（" + pairs[0][0] + "年度，" + trend(row) + "）" : label + "未取得";
}

function buildAnswer(asset, data) {
  const { urls, incomeRows, mainRows, cashRows, balanceRows, reports } = data;
  const revenue = findRow(incomeRows, "营业总收入");
  const operatingProfit = findRow(incomeRows, "营业利润");
  const netProfit = findRow(incomeRows, "归属母公司净利润");
  const operatingCash = findRow(cashRows, "经营活动产生的现金流量净额");
  const cash = findRow(balanceRows, "货币资金");
  const debt = findRow(balanceRows, "长期借款");
  const assets = findRow(balanceRows, "总资产");
  const liabilities = findRow(balanceRows, "总负债");
  const equity = findRow(balanceRows, "所有者权益");
  const grossMargin = indicatorRow(mainRows, "F078N");
  const operatingMargin = indicatorRow(mainRows, "F011N");
  const roe = indicatorRow(mainRows, "F067N");
  const debtRatio = indicatorRow(mainRows, "F041N");
  const officialPage = CNINFO_ORIGIN + "/new/disclosure/stock?tabName=data&f002v=001001&stockCode=" + asset.code + "&type=info";
  const missing = ["扣非净利润、自由现金流、资本开支、应收账款、存货、合同负债、商誉及减值、租赁负债、受限资金、审计意见和实时股价"].join("");
  const cashProfitGap = latestValue(operatingCash) !== null && latestValue(netProfit) !== null ? latestValue(operatingCash) - latestValue(netProfit) : null;
  const lines = [];
  lines.push("证券身份与分析边界");
  lines.push("- 证券：" + asset.name + "（" + asset.code + "），市场：A股，交易所板块：" + asset.plate.toUpperCase() + "。");
  lines.push("- 本次数据直接来自巨潮资讯结构化接口。未取得的指标明确标为未核实，不补造实时行情或缺失财报数字。");
  lines.push("投资摘要与业务概况");
  lines.push("- 这是一份基于官方财务接口的自动化初筛。业务分部、客户结构和竞争格局需要结合公司年报正文进一步核对。");
  lines.push("- 收入表现：" + lineValue(revenue, "营业收入", "万元", urls.income) + "。");
  lines.push("业务质量与竞争优势");
  lines.push("- 官方结构化接口未提供足够的业务分部和市场份额字段，因此不对品牌、资源禀赋或竞争壁垒作确定性判断。");
  lines.push("财务质量与财报核查");
  lines.push("收入与利润");
  lines.push(metricLine("营业总收入", revenue, " 万元", urls.income));
  lines.push(metricLine("营业利润", operatingProfit, " 万元", urls.income));
  lines.push(metricLine("归属母公司净利润", netProfit, " 万元", urls.income));
  lines.push(metricLine("毛利率", grossMargin, " %", urls.main));
  lines.push(metricLine("营业利润率", operatingMargin, " %", urls.main));
  lines.push(metricLine("加权净资产收益率（ROE）", roe, " %", urls.main));
  lines.push("现金流");
  lines.push(metricLine("经营活动产生的现金流量净额", operatingCash, " 万元", urls.cash));
  lines.push("- 利润与经营现金流：" + (cashProfitGap === null ? "未取得足够同口径数据，无法判断。" : "最新年度经营现金流与归母净利润差额约" + fmt(cashProfitGap) + "万元，仍需结合现金流量表附注核对。"));
  lines.push("资本开支");
  lines.push("- 资本开支：未取得；报告期：未取得；数据日期：未取得；来源链接：未检索；核验状态：未核实。");
  lines.push("资产负债表");
  lines.push(metricLine("货币资金", cash, " 万元", urls.balance));
  lines.push(metricLine("总资产", assets, " 万元", urls.balance));
  lines.push(metricLine("总负债", liabilities, " 万元", urls.balance));
  lines.push(metricLine("所有者权益", equity, " 万元", urls.balance));
  lines.push(metricLine("长期借款", debt, " 万元", urls.balance));
  lines.push(metricLine("资产负债率", debtRatio, " %", urls.main));
  lines.push("非经常性损益");
  lines.push("- 扣非净利润、政府补助、资产处置及会计口径变化：未从本次结构化接口取得；报告期：未取得；数据日期：未取得；来源链接：未检索；核验状态：未核实。");
  lines.push("审计意见");
  lines.push("- 审计意见、关联交易、股权激励与分红：需打开年报正文核对，本次接口未返回对应字段。报告直链见下方。");
  lines.push("估值情景");
  lines.push("- 实时股价和总股本未从本次官方接口取得，因此不输出伪精确 PE、PB 或目标价。");
  lines.push("- 悲观情景：收入增速下降且利润率收窄。基准情景：收入和利润率维持最新三年区间。乐观情景：收入恢复增长且现金流改善。估值应在补齐股价、股本和净债务后计算。");
  lines.push("催化剂");
  lines.push("- 下一份年报或季报披露、经营现金流改善、毛利率回升、资本开支和分红政策变化，均可作为可验证催化剂。");
  lines.push("主要风险与反证条件");
  lines.push("- 财务数据仍有未取得项，不能据此形成完整投资结论。若收入、利润率或经营现金流持续恶化，或年报审计意见出现保留事项，应下调判断。");
  lines.push("结论、监测清单和需要进一步核实");
  lines.push("- 结论：当前结果适合做官方数据初筛，不能替代完整年报阅读。重点补核" + missing + "。");
  lines.push("- 官方个股披露页：" + officialPage);
  if (reports.length) {
    lines.push("- 官方年报直链：");
    for (const report of reports) lines.push("- " + report.title + "（披露日期：" + report.date + "）：" + report.url);
  }
  lines.push("- 数据边界：本次查询时间为" + new Date().toISOString().slice(0, 10) + "，数据期以每行报告期和数据日期为准。");
  return lines.join("\n");
}

async function fetchCninfoAshareData(security) {
  const asset = await resolveAshare(security);
  if (!asset?.sign) return null;
  const urls = {
    main: CNINFO_DATA + "/financialData/getMainIndicators?scode=" + asset.code + "&sign=" + asset.sign,
    income: CNINFO_DATA + "/financialData/getIncomeStatement?scode=" + asset.code + "&sign=" + asset.sign,
    cash: CNINFO_DATA + "/financialData/getCashFlowStatement?scode=" + asset.code + "&sign=" + asset.sign,
    balance: CNINFO_DATA + "/financialData/getBalanceSheets?scode=" + asset.code + "&sign=" + asset.sign,
  };
  const [main, income, cash, balance, reports] = await Promise.all([
    fetchOfficialJson(urls.main), fetchOfficialJson(urls.income), fetchOfficialJson(urls.cash), fetchOfficialJson(urls.balance), fetchAnnualReportLinks(asset).catch(() => []),
  ]);
  return {
    asset,
    urls,
    reports,
    mainRows: main?.data?.records?.[0]?.year || [],
    incomeRows: income?.data?.records?.[0]?.year || [],
    cashRows: cash?.data?.records?.[0]?.year || [],
    balanceRows: balance?.data?.records?.[0]?.year || [],
  };
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "access-control-allow-origin": "*" } });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/open" || url.pathname === "/open/") return Response.redirect(url.origin + "/#web-research", 302);
    if (url.pathname === "/api/research" && request.method === "POST") {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== "object") return json({ error: "请求内容无效。" }, 400);
      const security = String(body.security ?? "").trim();
      const market = String(body.market ?? "").trim();
      if (!security) return json({ error: "请填写公司名称或证券代码。" }, 400);
      if (security.length > 160) return json({ error: "公司名称或证券代码过长。" }, 400);
      const shouldFetchAshare = market.includes("A股") || market === "未指定" || /(?:\.SZ|\.SH)\b/i.test(security) || /(?<!\d)\d{6}(?!\d)/.test(security);
      if (!shouldFetchAshare) return json({ answer: "当前免费后端已迁移到 Cloudflare Worker。港股、美股和 ETF 的结构化官方数据接口尚未接入，本次不编造数字，请改用 A 股代码或名称。", officialData: false });
      try {
        const data = await fetchCninfoAshareData(security);
        if (!data) return json({ error: "未能从巨潮资讯解析到该 A 股证券，请检查名称或代码。" }, 404);
        return json({ answer: buildAnswer(data.asset, data), officialData: true, backend: "cloudflare-worker-cninfo" });
      } catch (error) {
        return json({ error: "官方数据接口暂时不可用，请稍后重试。" }, 502);
      }
    }
    return new Response(page(), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
  },
};

