/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

router.on('/').render('pages/home').as('home')
router.on('/habilidades').render('pages/habilidades').as('habilidades')
router.on('/proyectos').render('pages/proyectos').as('proyectos')
router.on('/contacto').render('pages/contacto').as('contacto')
router.on('/proyectos/hackathon').render('pages/proyectos/hackathon')
router.on('/proyectos/expo').render('pages/proyectos/expo')
router.on('/proyectos/expotech').render('pages/proyectos/expotech')
router.on('/proyectos/multimedia').render('pages/proyectos/multimedia')
router.on('/proyectos/logicmate').render('pages/proyectos/logicmate')
router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create'])
    router.post('signup', [controllers.NewAccount, 'store'])

    router.get('login', [controllers.Session, 'create'])
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router.on('/dashboard').render('pages/dashboard').as('dashboard')
    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())
