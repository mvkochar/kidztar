type TFaq = {
    id: number
    question: string
    answer: string
}

const FaqItemsList: TFaq[] = [
    {
        id: 1,
        question: 'What age groups do you cater to?',
        answer: 'Quisque id luctus mauris. Sed sit amet dictum ex. Nunc porta ante ac nisl.'
    },

    {
        id: 2,
        question: 'What are the school hours?',
        answer: 'Vivamus vel est quis orci vulputate vehicula. Nulla vestibulum, tortor et molestie ullamcorper, ipsum.'
    },

    {
        id: 3,
        question: 'Is there a summer program?',
        answer: 'Yes, we offer a fun and engaging summer program for various age groups.'
    },

    {
        id: 4,
        question: 'What meals are provided?',
        answer: 'Nunc at pellentesque tellus, vel ultricies enim. Mauris malesuada velit pretium erat eleifend, et.'
    },

    {
        id: 5,
        question: 'What is your teacher to child ratio?',
        answer: 'Praesent bibendum eu massa non tincidunt. Orci varius natoque penatibus et magnis dis parturient.'
    },
]

export default FaqItemsList