import './footer.css'
import { Logo } from './logo'

function VisualSeparator({id} : {[key: string]: any}) {
    return (
        <div style={{width: '16px', backgroundColor: '#ffffff11', borderTopLeftRadius: '8px', borderTopRightRadius: '8px', marginLeft: '32px'}} className='fade' id={'fvs' + id} />
    )
}

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <>
            <footer>
                <div style={{width: '180px', height: '180px', marginLeft: '16px', left: '16px', position: 'absolute', display: 'block', zIndex: 2, borderRadius: '32px', outline: '1px solid #ffffff50'}}>
                    <Logo />
                </div>
                <div style={{translate: 'calc(180px + 48px) 16px', zIndex: 2}}>
                    <h3 className='name'>JustStudio.</h3>
                    <strong style={{translate: '0px -16px'}}>a System Development Studio</strong>
                    <small style={{bottom: '32px', position: 'absolute'}}><hr />&copy; 2020-{currentYear} JustStudio.<br />All rights reserved.<hr />The source code of this website is licensed under the MIT License,<br />&copy; 2024-{currentYear} JustStudio.<hr/><small>The dot in "JustStudio." is part of the name.</small></small>
                </div>
                <div style={{flexDirection: 'row', translate: '-32px 16px'}}>
                    <VisualSeparator id='1' />
                    <div className='section' id='fs1'>
                        {/* @ts-ignore */}
                        <h3 style={{'--ad': 1}}>Games</h3>
                        <a href="https://www.roblox.com/games/9201462652/Find-the-cats-Morphs" target='_blank'>Find the Cats</a>
                        <hr style={{marginTop: '62px', opacity:.1}} />
                    </div>
                    <VisualSeparator id='2' />
                    <div className='section' id='fs2'>
                        {/* @ts-ignore */}
                        <h3 style={{'--ad': 2}}>Products</h3>
                        <a href="https://just.js.org/" target='_blank'>Just an Ultimate Site Tool</a>
                        <a href="https://justc.is-a.dev/" target='_blank'>JUSTC</a>
                        <hr style={{marginTop: '35px', opacity:.1}} />
                    </div>
                    <VisualSeparator id='3' />
                    <div className='section' id='fs3'>
                        {/* @ts-ignore */}
                        <h3 style={{'--ad': 3}}>Services</h3>
                        <a href="/account" target='_self'>Accounts</a>
                        <a href="/trust" target='_self' className='footerhide'>Trust</a>
                        <hr style={{marginTop: '35px', opacity:.1}} />
                        {/* @ts-ignore */}
                        <h3 style={{'--ad': 3}} className='footerhide'>Terms</h3>
                        <a href="/terms" target='_self' className='footerhide'>Terms of Service</a>
                        <a href="/privacy" target='_self' className='footerhide'>Privacy Policy</a>
                    </div>
                    <VisualSeparator id='4' />
                    <div className='section' id='fs4'>
                        {/* @ts-ignore */}
                        <h3 style={{'--ad': 4}}>Connect</h3>
                        <a href="/r/discord" target='_blank'>Discord Server</a>
                        <a href="/r/github" target='_blank'>GitHub Organization</a>
                        <a href="/r/roblox" target='_blank'>Roblox Community</a>
                        <hr style={{marginTop: '8px'}} />
                        <a href="mailto:support@juststudio.is-a.dev" target='_blank'><small>support@juststudio.is-a.dev</small></a>
                    </div>
                    <div />
                </div>
            </footer>
            <div className='afterfooter'>{/* @ts-ignore */
                String(import.meta.env.VITE_COMMIT_SHA || 'dev').slice(0, 8)
            }</div>
        </>
    )
}

export default Footer