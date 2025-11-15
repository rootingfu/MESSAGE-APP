const templates = {
  login: () => `
    <div class="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark p-4 group/design-root overflow-x-hidden">
        <div class="flex w-full max-w-md flex-col items-center gap-12 py-10">
            <div class="flex w-full items-center justify-center">
                <h1 class="text-4xl font-extrabold" style="color: #6a60f5;">CATCH<span class="text-pink-400"> TALK</span></h1>
            </div>
            <div class="flex w-full flex-col items-stretch gap-4">
                <label class="flex flex-col flex-1">
                    <input class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-zinc-800 dark:text-zinc-200 focus:outline-0 focus:ring-2 focus:ring-purple-400 border border-gray-300 dark:border-gray-600 bg-input-bg-light dark:bg-input-bg-dark h-14 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-4 text-base font-normal leading-normal" placeholder="아이디" value=""/>
                </label>
                <label class="flex flex-col flex-1">
                    <input class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-zinc-800 dark:text-zinc-200 focus:outline-0 focus:ring-2 focus:ring-purple-400 border border-gray-300 dark:border-gray-600 bg-input-bg-light dark:bg-input-bg-dark h-14 placeholder:text-gray-400 dark:placeholder:text-gray-500 p-4 text-base font-normal leading-normal" placeholder="비밀번호" type="password" value=""/>
                </label>
                <div class="pt-4">
                    <a href="#friends" class="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-gradient-to-r from-purple-400 to-pink-400 text-white text-lg font-bold leading-normal tracking-[0.015em]">
                        <span class="truncate">로그인</span>
                    </a>
                </div>
                <div class="flex justify-center">
                    <div class="flex items-center flex-1 gap-3 flex-wrap pt-4 justify-center">
                        <button class="flex cursor-pointer items-center justify-center overflow-hidden bg-transparent text-blue-500 dark:text-blue-400 text-sm font-bold leading-normal tracking-[0.015em] hover:underline">
                            <span class="truncate">계정 찾기</span>
                        </button>
                        <div class="w-px h-3 bg-gray-300 dark:bg-gray-600 self-center"></div>
                        <button class="flex cursor-pointer items-center justify-center overflow-hidden bg-transparent text-gray-500 dark:text-gray-400 text-sm font-bold leading-normal tracking-[0.015em] hover:underline">
                            <span class="truncate">회원가입</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `,
  friends: () => `
    <div class="relative flex h-auto min-h-screen w-full flex-col bg-white dark:bg-background-dark group/design-root overflow-x-hidden font-display">
        <div class="flex-1 pb-24">
            <header class="sticky top-0 z-10 flex items-center bg-white/80 dark:bg-background-dark/80 backdrop-blur-sm p-4 pb-3 justify-between">
                <h1 class="text-text-light-primary dark:text-text-dark-primary text-2xl font-bold leading-tight tracking-[-0.015em] flex-1">친구</h1>
                <div class="flex items-center justify-end space-x-2">
                    <button class="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-transparent text-text-light-primary dark:text-text-dark-primary text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
                        <span class="material-symbols-outlined text-2xl">person_add</span>
                    </button>
                </div>
            </header>
            <div class="px-4 py-2">
                <div class="flex w-full items-center gap-2">
                    <div class="relative flex-1">
                        <label class="flex flex-col min-w-40 h-11 w-full">
                            <div class="flex w-full flex-1 items-stretch rounded-xl h-full">
                                <div class="text-text-light-secondary dark:text-text-dark-secondary flex border-none bg-surface-light dark:bg-surface-dark items-center justify-center pl-3.5 rounded-l-xl border-r-0">
                                    <span class="material-symbols-outlined text-xl">search</span>
                                </div>
                                <input class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-text-light-primary dark:text-text-dark-primary focus:outline-0 focus:ring-0 border-none bg-surface-light dark:bg-surface-dark focus:border-none h-full placeholder:text-text-light-secondary placeholder:dark:text-text-dark-secondary px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="이름으로 검색" value=""/>
                            </div>
                        </label>
                    </div>
                    <button class="flex-shrink-0 flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-11 w-11 bg-surface-light dark:bg-surface-dark text-text-light-secondary dark:text-text-dark-secondary text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
                        <span class="material-symbols-outlined text-xl">tune</span>
                    </button>
                </div>
            </div>
            <div class="h-1 bg-white dark:bg-background-dark"></div>
            <div class="px-4 pt-2 pb-1">
                <div class="flex items-center gap-4 bg-white dark:bg-background-dark min-h-[72px] py-2 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-2xl h-16 w-16" data-alt="User's profile picture" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCj6DDsH3t5F0-lFZU_dztMq_3dzmaJGAHa64cwGdfdcVh3XWAq2rbQo1goAzwBN-OFFQG88nAteuso3PLpZLWZeVS3DsXtO-4IZpScD0Ah1DpttWqkps2FbRe07QYX4jRgbNYL_T8FL9jWMDlMjV1raXaKSDJ5Qy5z0BNJgk25esLn1-1iPrxf3GyLki23iTcBCaUv-ZeGhr6k-WbLMp0zSduZGYOgOVzjUL4sIk4J2qQhPtwe2vcMI7Ofsm2fPZo2A7Ilc0ipnYw");'></div>
                        <div class="flex flex-col justify-center">
                            <p class="text-text-light-primary dark:text-text-dark-primary text-lg font-medium leading-normal line-clamp-1">내 이름</p>
                            <p class="text-text-light-secondary dark:text-text-dark-secondary text-sm font-normal leading-normal line-clamp-2">내 상태 메시지</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="px-4">
                <hr class="border-t border-surface-light dark:border-surface-dark my-3"/>
            </div>
            <main class="flex-1">
                <h2 class="text-text-light-secondary dark:text-text-dark-secondary text-xs font-medium leading-tight tracking-[-0.015em] px-4 pb-2 pt-2">친구 8</h2>
                <div class="flex flex-col">
                    <div class="flex items-center gap-3 bg-white dark:bg-background-dark px-4 min-h-[60px] py-2 hover:bg-surface-light dark:hover:bg-surface-dark cursor-pointer">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-12 w-12" data-alt="Profile picture of 김민준" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuAZ1qQf9bPg0stwEPfTJ-lbpkQBsC07Lqon9xc5eSUAfN9CziHP0KdXaPqN0M7mXNSrR1xkdDpD1i37z56BRIcJ7noBqmmF5UqydDCRrdlSE_M5rXVTFpMyxS0OIBVmrjanOoE2WF8_jLu_9CxTcr47a5bjD6Vm5khQ2yAhPgfQkstq6Kn7aDUg1ePFuSdr1KJUR-dHHx3za03YvewBlyXAmA4OxtlOrLievezD4gOb9bgNs_-Ut_dkB6YUmNP9f0zmmnr_wZx40aw");'></div>
                        <p class="text-text-light-primary dark:text-text-dark-primary text-base font-normal leading-normal flex-1 truncate">김민준</p>
                    </div>
                    <div class="flex items-center gap-3 bg-white dark:bg-background-dark px-4 min-h-[60px] py-2 hover:bg-surface-light dark:hover:bg-surface-dark cursor-pointer">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-12 w-12" data-alt="Profile picture of 박서연" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuC9c4e1pNce9orBbwhr8WnoN1GSrDXNA_iyvgsINq08HuPW91w06sgeHUVkxwtbmtESBdyCwbDuKVfqmzPbFFKevY7Es01Mf9C91Tv0Q4mVcZzOxHVarAb_HFZ-s2znGnXOsMj0rQZ2gHNuFO7f0k0keHhFGVo2EWrrItWd5Juk-M-7sN6B73j_bnIbkgy8cT6k1IteVLxIup0HLvBcqHAEKmMiCedi6I7opN_WTa5-WXaVVTye4DmPyQtLw0lhWFOxp1QkJqIaa-k");'></div>
                        <p class="text-text-light-primary dark:text-text-dark-primary text-base font-normal leading-normal flex-1 truncate">박서연</p>
                    </div>
                    <div class="flex items-center gap-3 bg-white dark:bg-background-dark px-4 min-h-[60px] py-2 hover:bg-surface-light dark:hover:bg-surface-dark cursor-pointer">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-12 w-12" data-alt="Profile picture of 이서준" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkfW_75I_zi6vFf_7xVYr_HdanmUe89dtXVxslwRiuIV5XjJ84pDl3LngjfLsoZIwcgn69RYIfrNAtM9mmaFuBk21TULv2j2Q0WdZrTBxvbPT1OIHXUscDiFo8SZkXYfkjfQ65Ulz67L6_LSzMpbrTeNqloXxbga4AlxTmoI-apw2qM4Jxt1eLT_dkS3p6SIvsdRXyzY-gX52tui1vAXc9KzZeIO8znanVqIyVVKj0Sb0K98mME55_M3NOYj0OoAp_-cnj1N1_Grw");'></div>
                        <p class="text-text-light-primary dark:text-text-dark-primary text-base font-normal leading-normal flex-1 truncate">이서준</p>
                    </div>
                    <div class="flex items-center gap-3 bg-white dark:bg-background-dark px-4 min-h-[60px] py-2 hover:bg-surface-light dark:hover:bg-surface-dark cursor-pointer">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-12 w-12" data-alt="Profile picture of 정지우" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuB6ZUcD-LTaRK3-fk2AEzVkR7BB-i6yazlETPDsrMZWj_cxtie7YQ0rj7lMlhGqSgl5jgIew6U8Qi8O-gvwTRlsnpOTUtsoqisITn8oiRECRg91z8JBu564BCKiugn-kd51JHBhozf8c4EeQoTnIK8VHhAnfizUUFwymvTJaBdCJhbNWea0OKsBWD6KBDPS2PJIjNQz089xp7JX3VZYQXHpMCFV-kXmxPvvSsDnTjNw0N2Tu9jJXFd2nrCWG3EeMQHmnNUNCyEvZrI");'></div>
                        <p class="text-text-light-primary dark:text-text-dark-primary text-base font-normal leading-normal flex-1 truncate">정지우</p>
                    </div>
                    <div class="flex items-center gap-3 bg-white dark:bg-background-dark px-4 min-h-[60px] py-2 hover:bg-surface-light dark:hover:bg-surface-dark cursor-pointer">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-12 w-12" data-alt="Profile picture of 최예준" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuC3AuCDW96-7dzoDyPLxtIBeLQKrjseWBYR0vb3N64-fQW9i-Ts7r41c_U1FGjXQTzX4aSNz6KsDSBNmDpY6A6MGMFpCqtgVnlr6qooabxWLVQDRUzUwEfwZHWqxJEOsF6H7oP9UlR6nPLcwiqWL7vPb4AMfqmE4_hHebQKZRgcjmyl6SKHCydqnQZftXhWOgKDndv98NCP53AYImLCDVVunL8IcJq2T1s-S5jgchX4fhdauJO5gEAxAR6Ui-qiKlcsCUeCxKolhf8");'></div>
                        <p class="text-text-light-primary dark:text-text-dark-primary text-base font-normal leading-normal flex-1 truncate">최예준</p>
                    </div>
                    <div class="flex items-center gap-3 bg-white dark:bg-background-dark px-4 min-h-[60px] py-2 hover:bg-surface-light dark:hover:bg-surface-dark cursor-pointer">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-12 w-12" data-alt="Profile picture of 한지민" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuAr9jCMqJwIMp4uALLq7yBq-cNo7Tlla6ZaSm2S_sCFmhPR3y1SXsjGZS9mGWvWeHoFbOFEFBO4EhYq-sghdK5f9ZE0DzHS3S7SEuYYUUqtQPCTEgpJuypNGc6XMhX_201clh0zc2T8HgDbiQ1fUagr-AImwqkTy8C-iXMWv3lde6GAjnuCM6q9hdey85priMcw8H4gLEOvhwu0imnagYouW0cIf1QGsfDwNPxzOqzjHt0queeJJ4j51uZ-pGGbWZDkqXixtD9-1CA");'></div>
                        <p class="text-text-light-primary dark:text-text-dark-primary text-base font-normal leading-normal flex-1 truncate">한지민</p>
                    </div>
                    <div class="flex items-center gap-3 bg-white dark:bg-background-dark px-4 min-h-[60px] py-2 hover:bg-surface-light dark:hover:bg-surface-dark cursor-pointer">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-12 w-12" data-alt="Profile picture of 강하준" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBEXWRKN-8sADQi6_tSDamOxd672DYyhdTFN-z_snM9l8YNdQk_oX1IeSjnRMWUPxH2WNIhKTTtzKhnO_mUXiOjRNwzpGW8J5-QNqkmaFF8UNz7Pqv918UjnoQZLp6MOmvArx3EGqr1Tfod8eDMpW9ulOu62nnXt_sv9xDl_L1JR3dEL-P-fTjVbYE1dqN8BtA39Claos-mo6-ByBwrKbXeuz4yEg39Ra8Ai8k36WEgK6K8_yKQEEs0bQKa_SKi1wvhNX83r2EGr8E");'></div>
                        <p class="text-text-light-primary dark:text-text-dark-primary text-base font-normal leading-normal flex-1 truncate">강하준</p>
                    </div>
                    <div class="flex items-center gap-3 bg-white dark:bg-background-dark px-4 min-h-[60px] py-2 hover:bg-surface-light dark:hover:bg-surface-dark cursor-pointer">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-12 w-12" data-alt="Profile picture of 윤서아" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBXXVMicvAyRygxp1Iuf480h8NctHoPd_ZWZ8YOwd0_mhqlWk_Dm0WFdudgFgjy7o8Rtkl5GdsexeXJIQit5lB2DLqfKfhU1pBmbKhkOkIWhp4YpofS7EHhOE4e0VkX5xqjGvweaXdYX3qwwI8w4OXwEGQpSl1UVoRfJTF6S1AvfAEbVo7D_Cf5EASEx2Qyt5qOLKyQbABeX_uIvwciSGbggG6zq0KBiKWDVjhp6t68rBBuVI0Tt48ZaXSuw5rRaqHq9Zu6rXQJ0GM");'></div>
                        <p class="text-text-light-primary dark:text-text-dark-primary text-base font-normal leading-normal flex-1 truncate">윤서아</p>
                    </div>
                </div>
            </main>
        </div>
        <nav class="fixed bottom-0 left-0 right-0 z-20 bg-white/90 dark:bg-background-dark/90 backdrop-blur-sm border-t border-surface-light dark:border-surface-dark">
            <div class="mx-auto flex h-20 max-w-md items-center justify-around px-2">
                <a class="flex flex-1 flex-col items-center justify-center gap-1 text-active-purple" href="#friends">
                    <span class="material-symbols-outlined fill text-2xl">group</span>
                    <span class="text-xs font-semibold">친구리스트</span>
                </a>
                <a class="flex flex-1 flex-col items-center justify-center gap-1 text-text-light-secondary dark:text-text-dark-secondary hover:text-text-light-primary dark:hover:text-text-dark-primary" href="#chat">
                    <span class="material-symbols-outlined text-2xl">chat_bubble</span>
                    <span class="text-xs font-medium">채팅방</span>
                </a>
                <a class="flex flex-1 flex-col items-center justify-center gap-1 text-text-light-secondary dark:text-text-dark-secondary hover:text-text-light-primary dark:hover:text-text-dark-primary" href="#map">
                    <span class="material-symbols-outlined text-2xl">map</span>
                    <span class="text-xs font-medium">지도맵</span>
                </a>
                <a class="flex flex-1 flex-col items-center justify-center gap-1 text-text-light-secondary dark:text-text-dark-secondary hover:text-text-light-primary dark:hover:text-text-dark-primary" href="#profile">
                    <span class="material-symbols-outlined text-2xl">person</span>
                    <span class="text-xs font-medium">내정보</span>
                </a>
            </div>
        </nav>
    </div>
  `,
  chat: () => `
    <div class="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
        <div class="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm p-4 justify-between border-b border-border-light dark:border-border-dark">
            <h1 class="text-text-light-primary dark:text-dark-primary text-2xl font-bold">채팅</h1>
            <div class="flex items-center gap-2">
                <button class="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 text-text-light-primary dark:text-dark-primary">
                    <span class="material-symbols-outlined text-2xl">search</span>
                </button>
                <button class="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 text-text-light-primary dark:text-dark-primary">
                    <span class="material-symbols-outlined text-2xl">chat_add_on</span>
                </button>
            </div>
        </div>
        <main class="flex-1 overflow-y-auto pb-20">
            <div class="flex items-center gap-4 bg-primary/10 dark:bg-primary/20 px-4 min-h-[72px] py-3 justify-between">
                <div class="flex items-center gap-4 w-full">
                    <div class="relative shrink-0">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-14 w-14" data-alt="Profile picture of Design Team" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuA-7V4dw_e-QPVNtLoieiQpRsHx5HjfAFYYrmLBsLg7aor-1H6-G-CAzH3EfQLA7gkJsawRfOsy0pmoYiZjxKn0mj6OdH8go3rhEpD2pcAJ9Rs_pNTVBQQz1bxsZkW3LyPS39cUcdxp9GssRVMP2QjDXCmqqlBlgYdmX4iCjLuw2gG9j0MXJSp9ewfax2myde0JecvlCk94xv8rMd5N7cZzw-8Qo-477KvTxld693hCbN2vYOuYOxTOmz0rmLK6Oz7zQBb6JcxxyLE");'></div>
                    </div>
                    <div class="flex flex-col justify-center flex-grow overflow-hidden">
                        <div class="flex items-center gap-2">
                            <p class="text-text-light-primary dark:text-dark-primary text-base font-bold leading-normal truncate">디자인 팀 프로젝트 📌</p>
                        </div>
                        <p class="text-text-light-secondary dark:text-dark-secondary text-sm font-normal leading-normal truncate">네, 확인하고 바로 공유 드릴게요!</p>
                    </div>
                    <div class="shrink-0 flex flex-col items-end gap-1.5">
                        <p class="text-text-light-secondary dark:text-dark-secondary text-xs font-normal leading-normal">오후 2:45</p>
                        <div class="flex size-6 items-center justify-center rounded-full bg-accent text-white text-xs font-bold"><span>3</span></div>
                    </div>
                </div>
            </div>
            <div class="flex items-center gap-4 bg-background-light dark:bg-background-dark px-4 min-h-[72px] py-3 justify-between">
                <div class="flex items-center gap-4 w-full">
                    <div class="relative shrink-0">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-14 w-14" data-alt="Profile picture of Jane Doe" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuB0CJQBdzhI7KErm2LTcxxMuysMEfsvMelXKAlburDgbt9lpSzTBz7NAIL2PHlSC_WnutBE1enQGXipxEQvw0gcHPWQSyS-OOPMPEbNh8ifjrpGnkQy7aomlmt47jgXKy6Rambo0xZ-bewQ3UXpo-cQnopglC9JCOsU8DwH8ZSZwXmLQANu67JjqWJtAmLHx8o1hOdKvxvRvYgw45Q6z58Zr5GQf7qfpujjZ8n8zxvpHLO2xOhdH8MrJWw-PYRdDbHwb3Lul9Z3KAE");'></div>
                    </div>
                    <div class="flex flex-col justify-center flex-grow overflow-hidden">
                        <p class="text-text-light-primary dark:text-dark-primary text-base font-bold leading-normal truncate">김민지</p>
                        <p class="text-text-light-secondary dark:text-dark-secondary text-sm font-normal leading-normal truncate">내일 뵐게요! 👋</p>
                    </div>
                    <div class="shrink-0 flex flex-col items-end gap-1.5">
                        <p class="text-text-light-secondary dark:text-dark-secondary text-xs font-normal leading-normal">오후 1:10</p>
                        <div class="flex size-6 items-center justify-center rounded-full bg-accent text-white text-xs font-bold"><span>1</span></div>
                    </div>
                </div>
            </div>
            <div class="flex items-center gap-4 bg-background-light dark:bg-background-dark px-4 min-h-[72px] py-3 justify-between">
                <div class="flex items-center gap-4 w-full">
                    <div class="relative shrink-0">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-14 w-14" data-alt="Profile picture of a group chat named Lunch Group" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBAZ3MmVst0NxYUfc0vWz-UVaLg7hCxW9Z0r8PJBsnRxrtAvsdwUnfAp3lmI52O5ONYifLqXLYWZ0olVYM16ADEKaD2C3SF6laflqrJEDwObFdhLZim6IJy_hzOs9yzBGpMxeI6iHS6ow5xgvkTNsWgIsNacNlPZz0FAxjqLmBhYsj4ExiRXgs-8krDgv3kjwhXUVuiebwp6HHR_zC7NNf_Lru8Uxt5xdrNcHb-mPnpNjpqJM302CydaKTnGdNYEyI6DTU3uFlnXl4");'></div>
                    </div>
                    <div class="flex flex-col justify-center flex-grow overflow-hidden">
                        <div class="flex items-center gap-2">
                            <p class="text-text-light-primary dark:text-dark-primary text-base font-bold leading-normal truncate">점심 메뉴 고민방 🍔</p>
                            <span class="text-text-light-secondary dark:text-dark-secondary text-sm font-medium">4</span>
                        </div>
                        <p class="text-text-light-secondary dark:text-dark-secondary text-sm font-normal leading-normal truncate">오늘 점심 뭐 먹을까요?</p>
                    </div>
                    <div class="shrink-0 flex flex-col items-end gap-1.5">
                        <p class="text-text-light-secondary dark:text-dark-secondary text-xs font-normal leading-normal">오전 11:58</p>
                    </div>
                </div>
            </div>
            <div class="flex items-center gap-4 bg-background-light dark:bg-background-dark px-4 min-h-[72px] py-3 justify-between">
                <div class="flex items-center gap-4 w-full">
                    <div class="relative shrink-0">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-14 w-14" data-alt="Profile picture of John Smith" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuAxmBwO3HKCSZ2tYPtEefJKStUWbWzOq4hQ18gDHzAOsiFTmDUh2R9IpvNbvxPJALlnsHHfRbiAOJv6qHX0i6K9DFzbaYZQZ8Axlpxp6C4_VUBpCmoVaLcKED2d0Ftya_1GqETL7LGlVLdT4wY5j_vtNZ6OJQkmh_ETfEtpB2kr90NYb-jIWEABVSRIriPzTIrfo1YTCYpDvqLVacluxkMOgeg4RtheT6hGMpkPk0wo6-N7mnzpDBFnoDc3Fdq15x2cH-IsbwdXAKA");'></div>
                    </div>
                    <div class="flex flex-col justify-center flex-grow overflow-hidden">
                        <p class="text-text-light-primary dark:text-dark-primary text-base font-bold leading-normal truncate">박서준</p>
                        <p class="text-text-light-secondary dark:text-dark-secondary text-sm font-normal leading-normal truncate">사진</p>
                    </div>
                    <div class="shrink-0 flex flex-col items-end gap-1.5">
                        <p class="text-text-light-secondary dark:text-dark-secondary text-xs font-normal leading-normal">어제</p>
                    </div>
                </div>
            </div>
            <div class="flex items-center gap-4 bg-background-light dark:bg-background-dark px-4 min-h-[72px] py-3 justify-between">
                <div class="flex items-center gap-4 w-full">
                    <div class="relative shrink-0">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-14 w-14" data-alt="Profile picture for a group chat" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuAOKY9a8RbjigkTCj_o4f85AncQPQWS0rqKeHGui5-zfispF1dmjtqWtvZPOlZTJ32Tx6QdL6hG9YeQf1GdtdS2KdUBt434GBCjG3w8uDcossXy2Ar8krBJLjGOC2pY0iYsM5rjslsZZcYTbFYVEyWDeXFvkJJ1HlIpNiX-exjq52ZbGXe3D0QbBx7rQAJNDOrFHZr6sKzhT4oNQxHUmV4UkRgt4ccUGTjIjoG69qCMwf_swZtI-LYHG9sth8yt4ARiYjyT4IkPlc4");'></div>
                    </div>
                    <div class="flex flex-col justify-center flex-grow overflow-hidden">
                        <div class="flex items-center gap-2">
                            <p class="text-text-light-primary dark:text-dark-primary text-base font-bold leading-normal truncate">사이드 프로젝트 멤버</p>
                            <span class="text-text-light-secondary dark:text-dark-secondary text-sm font-medium">6</span>
                        </div>
                        <p class="text-text-light-secondary dark:text-dark-secondary text-sm font-normal leading-normal truncate">이재훈: 다음 주 회의 일정 투표 부탁드립니다.</p>
                    </div>
                    <div class="shrink-0 flex flex-col items-end gap-1.5">
                        <p class="text-text-light-secondary dark:text-dark-secondary text-xs font-normal leading-normal">어제</p>
                    </div>
                </div>
            </div>
        </main>
        <div class="fixed bottom-0 left-0 right-0 z-10 grid grid-cols-4 items-center bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm border-t border-border-light dark:border-border-dark">
            <a class="flex flex-col items-center justify-center p-3 text-text-light-secondary dark:text-dark-secondary" href="#friends">
                <span class="material-symbols-outlined">person</span>
                <span class="text-xs font-medium">친구리스트</span>
            </a>
            <a class="flex flex-col items-center justify-center p-3 text-violet-600 dark:text-violet-500" href="#chat">
                <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">chat_bubble</span>
                <span class="text-xs font-bold">채팅방</span>
            </a>
            <a class="flex flex-col items-center justify-center p-3 text-text-light-secondary dark:text-dark-secondary" href="#map">
                <span class="material-symbols-outlined">map</span>
                <span class="text-xs font-medium">지도맵</span>
            </a>
            <a class="flex flex-col items-center justify-center p-3 text-text-light-secondary dark:text-dark-secondary" href="#profile">
                <span class="material-symbols-outlined">person_pin</span>
                <span class="text-xs font-medium">내정보</span>
            </a>
        </div>
    </div>
  `,
  map: () => `
    <div class="relative flex h-auto min-h-screen w-full flex-col bg-white group/design-root overflow-x-hidden">
        <div class="relative flex-1 flex flex-col h-full pb-24">
            <div class="absolute top-0 left-0 right-0 z-10 p-4">
                <div class="flex items-center justify-between">
                    <button class="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/90 dark:bg-black/70 backdrop-blur-sm shadow-md">
                        <span class="material-symbols-outlined text-gray-800 dark:text-gray-200">arrow_back</span>
                    </button>
                    <div class="flex-1 text-center">
                        <h2 class="text-gray-800 dark:text-gray-200 text-lg font-bold leading-tight tracking-[-0.015em] bg-white/90 dark:bg-black/70 backdrop-blur-sm py-2 px-6 rounded-full inline-block shadow-md">위치 공유</h2>
                    </div>
                    <div class="w-10"></div>
                </div>
            </div>
            <div class="@container flex flex-col h-full flex-1">
                <div class="flex flex-1 flex-col">
                    <div class="bg-cover bg-center flex min-h-[320px] flex-1 flex-col justify-between" data-alt="A stylized map of a city area showing streets and buildings." style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuAVAtoTVjoiv6IpIkTvS9eYmVgTiuBTGvVJE6hhVoXr2FHCbUSPL7SM0NT50jSIjpmeY5BBRUWO7KCKsb6M2mGG4CGeP2_o-aiqdMnV5kam1JMxNjWXXMPxgEREdxdsDsghh3xZMcyPYlRXnACyW2sVPe2kQjnAl-xl0y7-N1a4bYN8RCo2GQDuhe03oKdjf_Yfg2qnXGnLKYsaaElR1tjL4qHOVxTR06T4_9koGsgnUhZZxjLYuSc7XmvZv8qsatpBOXKJ2FT8zvw");'>
                        <div class="p-4 pt-20">
                            <label class="flex flex-col min-w-40 h-12 shadow-lg">
                                <div class="flex w-full flex-1 items-stretch rounded-lg h-full">
                                    <div class="text-gray-500 flex border-none bg-white dark:bg-gray-800 items-center justify-center pl-4 rounded-l-lg border-r-0">
                                        <span class="material-symbols-outlined">search</span>
                                    </div>
                                    <input class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-gray-800 dark:text-gray-200 focus:outline-0 focus:ring-0 border-none bg-white dark:bg-gray-800 focus:border-none h-full placeholder:text-gray-500 dark:placeholder:text-gray-400 px-4 pl-2 text-base font-normal leading-normal" placeholder="장소 검색" value=""/>
                                </div>
                            </label>
                        </div>
                        <div class="absolute top-1/2 left-1/4">
                            <img class="h-12 w-12 rounded-full border-2 border-white shadow-lg" data-alt="Profile picture of a friend on the map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPMIIn9BCQD5bnI42ZE6FAy6fwQE22vwr10wGwcFl1wKdjrXTrn1mFBJS7H_NnwM8pxYIm5phnvKFOSFMQf4lJQsZxQckhL--pWx0SXTwSZ-uTYYn1muPue6WhBJnQNIP47jZtJUymS260B6j400EfRAwq71ODcawmuJsH2HAbXNCAUj2AavEb-Uli6EqtBazCUk94bNNW2wu9A_M1ZFqVSKNWC_useeWW3dDnVB6rMpwZBnyy9VM5wonhtf5qrYTFdr15uB_WMnY"/>
                        </div>
                        <div class="absolute top-2/3 left-2/3">
                            <img class="h-14 w-14 rounded-full border-4 border-primary shadow-lg" data-alt="Profile picture of another friend on the map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpAQ8NCD6Pz1PAs3iEs1TlEMrxDofqzuwkWHV7VggQld7ySbHAK3fdHVfXJtWSIrmJXcwSLpeywU34UL0NvBQ_XtquDfuv4ZuYNx09_hFujMsNyeWzQgn_gJGg3XW67zw5aGj-xRzXPb4b7S7g_PQDF7njFXks2F22PnjMmv79V-zhX3ZKCWNGWekT3TvycWto5oDU-KqIVWQwLISfUnMwWIKK2_dKoN7LqdbmqycTdjKKt8epqwG9ujURjgHe3Qd8IwL_35xBJrY"/>
                        </div>
                        <div class="absolute top-1/3 right-1/4">
                            <img class="h-12 w-12 rounded-full border-2 border-white shadow-lg" data-alt="Profile picture of a third friend on the map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAhlFafkqZ1914i727zYxFJpjsE8HHslye8jj-01_hDwjvDF6JsXG1zsU88J8TuRfaAz9Yjv9PtcOXPmiBPlqxn5uj8K_guCiw-kJToiP5TNwkLVLx8nEmHWX9tuQ8BcjAUdXyoZViXUQdvcDUP2eiBp6H4UNGfs4smCQYaI2n78WwWiqgk0RX2Q8-KsFFmp6Y_H-LFXaP8J7_CyvFeAPmLCI3xECyfG9eriYL_t6QMIQOpD7uDGDbbgCVsaBkuYSFkeUN_hvQWsg"/>
                        </div>
                        <div class="flex flex-col items-end gap-3 p-4">
                            <div class="flex flex-col gap-0.5 shadow-lg rounded-xl">
                                <button class="flex size-10 items-center justify-center rounded-t-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
                                    <span class="material-symbols-outlined text-gray-800 dark:text-gray-200">add</span>
                                </button>
                                <button class="flex size-10 items-center justify-center rounded-b-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
                                    <span class="material-symbols-outlined text-gray-800 dark:text-gray-200">remove</span>
                                </button>
                            </div>
                            <button class="flex size-10 items-center justify-center rounded-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-lg">
                                <span class="material-symbols-outlined text-gray-800 dark:text-gray-200">my_location</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="absolute bottom-24 left-0 w-full z-20">
            <div class="flex flex-col items-stretch bg-white dark:bg-gray-800 rounded-t-2xl shadow-[0_-4px_12px_rgba(0,0,0,0.1)]">
                <div class="flex h-5 w-full items-center justify-center pt-3">
                    <div class="h-1 w-9 rounded-full bg-gray-200 dark:bg-gray-600"></div>
                </div>
                <div class="p-5 pb-6">
                    <h3 class="text-gray-800 dark:text-gray-200 tracking-light text-xl font-bold leading-tight text-left pb-1">친구들과 위치를 공유해보세요</h3>
                    <p class="text-gray-500 dark:text-gray-400 text-sm pb-4">현재 3명의 친구가 위치를 공유 중입니다</p>
                    <div class="flex items-center space-x-2 pb-5">
                        <div class="flex -space-x-3">
                            <img class="h-8 w-8 rounded-full border-2 border-white dark:border-gray-800" data-alt="Friend's profile picture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKi0TCKuad6ZN2UFvzWwRV7GYgHCXZbFF42ibMwAZnpp9S8FxrZ83xgJNQvqnDfGWJGTRMe9MEnFpgU8AmEXdsAe2PfVXYmekPst-x8oUDpzsDyenxMvUIln2Unfciqd3vO2tiVFmmGzB_Ehs4pPtEBsetCtD8SO5ZmTR3s_QUd6_FbO_52yyVJfqIvxW13OSecwIlYbh2TfyHhk128P2Woe2Qe_p8Y9_iirFmDBmP3m0qerY3kPZrz1QJQVjCLaOjt_La8j56fV8"/>
                            <img class="h-8 w-8 rounded-full border-2 border-white dark:border-gray-800" data-alt="Friend's profile picture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCjZhLDGwca9DLUIT1aFsmRTOPtqC5X9ePLt5stuC4XkmejmktTJhPsc_1ShZMgbD95uZJVwV55WYUeA_27oKrvEyZt3FL3vGQT4IGX6-ZlUG7oZeZ-IXfOLSsFvAAn4JLBl2uottruQOHagfYTWhs2J5AdzhQQGEx_rlVd7G4fS744Ly-SJhFg95zirxe-MSutRbfLGsIAg640cZXHPIKkclZOsnNk2WYgPjSv-GPmhZWcx2jqSqAnUqbQOnZ15hVvsN-34ZfdB4"/>
                            <img class="h-8 w-8 rounded-full border-2 border-white dark:border-gray-800" data-alt="Friend's profile picture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxMTTNmAGsGpd7PB8VWPQ74oJ1GKm6fgFJxTxQ3tzgMYWOipISgYss-CzcaNsGVh42Zot03dReftUF-ak8dTTYOeeziMu3ByoEAcKcx6D_-dEgHg6AwiQulmGUlBKCohFDp4vXkArIJDQnhM2sl7cidwx0UaWUCoNTS_-NfW_8gVtbtJl96OyUz27kZzzImEEmDGez734PHbhaSUCC54A-CQFWpDBquXTZA_J3C6eflnCSBVTidT0JZCPcNlczdjxcp5JJFJhL-R8"/>
                        </div>
                        <span class="text-gray-500 dark:text-gray-400 text-sm font-medium">김민준님 외 2명</span>
                    </div>
                    <button class="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 bg-primary text-gray-800 text-base font-bold leading-normal tracking-[0.015em] min-w-0 px-2 gap-2">
                        <span class="material-symbols-outlined">location_on</span>
                        <span>내 위치 공유하기</span>
                    </button>
                </div>
            </div>
        </div>
        <div class="absolute bottom-0 left-0 w-full z-30">
            <div class="flex justify-around items-center h-24 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                <a class="flex flex-col items-center justify-center w-1/4 text-gray-500 dark:text-gray-400" href="#friends">
                    <span class="material-symbols-outlined text-3xl">group</span>
                    <span class="text-xs font-medium">친구리스트</span>
                </a>
                <a class="flex flex-col items-center justify-center w-1/4 text-gray-500 dark:text-gray-400" href="#chat">
                    <span class="material-symbols-outlined text-3xl">chat_bubble</span>
                    <span class="text-xs font-medium">채팅방</span>
                </a>
                <a class="flex flex-col items-center justify-center w-1/4 text-purple-active dark:text-purple-active" href="#map">
                    <span class="material-symbols-outlined text-3xl">map</span>
                    <span class="text-xs font-bold">지도맵</span>
                </a>
                <a class="flex flex-col items-center justify-center w-1/4 text-gray-500 dark:text-gray-400" href="#profile">
                    <span class="material-symbols-outlined text-3xl">person</span>
                    <span class="text-xs font-medium">내정보</span>
                </a>
            </div>
        </div>
    </div>
  `,
  profile: () => `
    <div class="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden pb-20">
        <div class="flex-1">
            <div class="flex items-center p-4 pb-2 justify-between bg-white dark:bg-content-dark">
                <div class="flex size-12 shrink-0 items-center text-text-light dark:text-text-dark">
                    <span class="material-symbols-outlined !text-2xl">arrow_back</span>
                </div>
                <h2 class="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] flex-1">내 정보</h2>
                <div class="flex size-12 shrink-0 items-center justify-end text-text-light dark:text-text-dark">
                    <span class="material-symbols-outlined !text-2xl">more_vert</span>
                </div>
            </div>
            <div class="p-4 @container bg-white dark:bg-content-dark">
                <div class="flex w-full flex-col gap-4 @[520px]:flex-row @[520px]:justify-between @[520px]:items-center">
                    <div class="flex gap-4">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-20 h-20 min-h-20" data-alt="User profile picture of a smiling person" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBEzjLucjjz0VYHJqrKZtFAaZZwGsXywX7TB5r3KEEgRzZ3M6mMGTDaYiLeGDmD__qd8Kpa4I3zikic-A1a7hSD38ThjhA61pZTJLOeyUdof4PEWbA5syRT2Yhq9abNHVDqXyi0aBxBfcYBJvd77KK-QRuLMBGbwzKlLgewkH2tUZZpe_y0amdZ8jrBRpQULOe6EWY0QrVI6XTUnXcKW-09js2VohHnVkMu3FOv_InmSojfv3jm1-izVqLT0NvwCFuDLyEo85PSumI");'></div>
                        <div class="flex flex-col justify-center">
                            <p class="text-text-light dark:text-text-dark text-[22px] font-bold leading-tight tracking-[-0.015em]">김민준</p>
                            <p class="text-text-muted-light dark:text-text-muted-dark text-base font-normal leading-normal">오늘도 좋은 하루!</p>
                        </div>
                    </div>
                    <button class="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-100 dark:bg-border-dark text-text-light dark:text-text-dark text-sm font-bold leading-normal tracking-[0.015em] w-full max-w-[480px] @[480px]:w-auto">
                        <span class="truncate">프로필 편집</span>
                    </button>
                </div>
            </div>
            <div class="h-px w-full bg-gray-100 dark:bg-border-dark"></div>
            <div class="@container bg-white dark:bg-content-dark">
                <div class="gap-2 px-4 grid-cols-[repeat(auto-fit,minmax(80px,_1fr))] grid">
                    <div class="flex flex-col items-center gap-2 py-4 text-center">
                        <div class="rounded-full bg-gray-100 dark:bg-border-dark p-3">
                            <span class="material-symbols-outlined !text-xl text-text-light dark:text-text-dark">qr_code_2</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-sm font-medium leading-normal">내 QR</p>
                    </div>
                    <div class="flex flex-col items-center gap-2 py-4 text-center">
                        <div class="rounded-full bg-gray-100 dark:bg-border-dark p-3">
                            <span class="material-symbols-outlined !text-xl text-text-light dark:text-text-dark">wallet</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-sm font-medium leading-normal">결제</p>
                    </div>
                    <div class="flex flex-col items-center gap-2 py-4 text-center">
                        <div class="rounded-full bg-gray-100 dark:bg-border-dark p-3">
                            <span class="material-symbols-outlined !text-xl text-text-light dark:text-text-dark">favorite</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-sm font-medium leading-normal">즐겨찾기</p>
                    </div>
                    <div class="flex flex-col items-center gap-2 py-4 text-center">
                        <div class="rounded-full bg-gray-100 dark:bg-border-dark p-3">
                            <span class="material-symbols-outlined !text-xl text-text-light dark:text-text-dark">redeem</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-sm font-medium leading-normal">쿠폰</p>
                    </div>
                </div>
            </div>
            <div class="h-2 bg-gray-100 dark:bg-background-dark"></div>
            <div class="flex flex-col bg-white dark:bg-content-dark">
                <h3 class="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">계정</h3>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">account_circle</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">이메일 및 전화번호</p>
                    </div>
                    <div class="shrink-0 text-text-light dark:text-text-dark">
                        <div class="flex size-7 items-center justify-center">
                            <span class="material-symbols-outlined !text-2xl">chevron_right</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">lock</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">비밀번호 변경</p>
                    </div>
                    <div class="shrink-0 text-text-light dark:text-text-dark">
                        <div class="flex size-7 items-center justify-center">
                            <span class="material-symbols-outlined !text-2xl">chevron_right</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">logout</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">로그아웃</p>
                    </div>
                    <div class="shrink-0 text-text-light dark:text-text-dark">
                        <div class="flex size-7 items-center justify-center">
                            <span class="material-symbols-outlined !text-2xl">chevron_right</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="h-2 bg-gray-100 dark:bg-background-dark"></div>
            <div class="flex flex-col bg-white dark:bg-content-dark">
                <h3 class="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">일반</h3>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">notifications</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">알림</p>
                    </div>
                    <div class="shrink-0 text-text-light dark:text-text-dark">
                        <div class="flex size-7 items-center justify-center">
                            <span class="material-symbols-outlined !text-2xl">chevron_right</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">palette</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">화면 및 테마</p>
                    </div>
                    <div class="shrink-0 text-text-light dark:text-text-dark">
                        <div class="flex size-7 items-center justify-center">
                            <span class="material-symbols-outlined !text-2xl">chevron_right</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">security</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">개인정보 보호</p>
                    </div>
                    <div class="shrink-0 text-text-light dark:text-text-dark">
                        <div class="flex size-7 items-center justify-center">
                            <span class="material-symbols-outlined !text-2xl">chevron_right</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">dark_mode</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">다크 모드</p>
                    </div>
                    <div class="shrink-0">
                        <label class="relative inline-flex cursor-pointer items-center" for="dark-mode-toggle">
                            <input class="peer sr-only" id="dark-mode-toggle" type="checkbox" value=""/>
                            <div class="peer h-6 w-11 rounded-full bg-gray-200 dark:bg-border-dark after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full dark:border-gray-600 dark:bg-gray-700"></div>
                        </label>
                    </div>
                </div>
            </div>
            <div class="h-2 bg-gray-100 dark:bg-background-dark"></div>
            <div class="flex flex-col bg-white dark:bg-content-dark pb-4">
                <h3 class="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">지원</h3>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">campaign</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">공지사항</p>
                    </div>
                    <div class="shrink-0 text-text-light dark:text-text-dark">
                        <div class="flex size-7 items-center justify-center">
                            <span class="material-symbols-outlined !text-2xl">chevron_right</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">help_center</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">고객센터/도움말</p>
                    </div>
                    <div class="shrink-0 text-text-light dark:text-text-dark">
                        <div class="flex size-7 items-center justify-center">
                            <span class="material-symbols-outlined !text-2xl">chevron_right</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-4 px-4 min-h-14 justify-between">
                    <div class="flex items-center gap-4">
                        <div class="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-border-dark shrink-0 size-10 text-text-light dark:text-text-dark">
                            <span class="material-symbols-outlined !text-2xl">info</span>
                        </div>
                        <p class="text-text-light dark:text-text-dark text-base font-normal leading-normal flex-1 truncate">앱 버전</p>
                    </div>
                    <p class="text-sm text-text-muted-light dark:text-text-muted-dark">v 1.0.0</p>
                </div>
            </div>
        </div>
        <div class="fixed bottom-0 left-0 right-0 z-50 flex h-20 border-t border-gray-100 bg-white dark:border-border-dark dark:bg-content-dark">
            <a class="flex flex-1 flex-col items-center justify-center gap-1 text-text-muted-light dark:text-text-muted-dark" href="#friends">
                <span class="material-symbols-outlined !text-2xl">person</span>
                <span class="text-xs font-medium">친구리스트</span>
            </a>
            <a class="flex flex-1 flex-col items-center justify-center gap-1 text-text-muted-light dark:text-text-muted-dark" href="#chat">
                <span class="material-symbols-outlined !text-2xl">chat_bubble</span>
                <span class="text-xs font-medium">채팅방</span>
            </a>
            <a class="flex flex-1 flex-col items-center justify-center gap-1 text-text-muted-light dark:text-text-muted-dark" href="#map">
                <span class="material-symbols-outlined !text-2xl">map</span>
                <span class="text-xs font-medium">지도맵</span>
            </a>
            <a class="flex flex-1 flex-col items-center justify-center gap-1 text-active-purple" href="#profile">
                <span class="material-symbols-outlined !text-2xl">account_circle</span>
                <span class="text-xs font-medium">내정보</span>
            </a>
        </div>
    </div>
  `
};
