import ControlException from '../utils/controlException';

module.exports = (sequelize: any, DataTypes: any) => {
    var Documents = sequelize.define('documents', {
        id: {
            type: DataTypes.INTEGER(6),
            allowNull: false,
            primaryKey: true,
            autoIncrement: true
        },
        title: {
            type: DataTypes.STRING(100),
            allowNull: true,
            validate: {
                validateCustom: (value: any) => {                    
                    if (value === null || value === undefined || value === '') {
                        // Permitir valores nulos según la configuración de allowNull
                        return;
                    }
                    
                    if (typeof value === 'string') {
                        value = value.trim();
                        if (value.length < 1) {
                            throw new ControlException('El título debe estar informado', 500);
                        }
                        if (value.length > 100) {
                            throw new ControlException('El título no debe superar los 100 caracteres', 500);
                        }
                
                        const regexp = new RegExp('^([0-9A-Za-z ñÑÁÉÍÓÚÄËÏÖÜáéíóúäëïöüÇç&\'._@-]+)$');
                        if (!value.match(regexp)) {
                            throw new ControlException('El formato del título es incorrecto', 500);
                        }
                        
                    } else {
                        throw new ControlException('El título debe ser una cadena de texto', 500);
                    }
                }
            }
        },
        description: {
            type: DataTypes.STRING(200),
            allowNull: true,
            validate: {
                validateCustom: (value: any) => {
                    if (value === null || value === undefined || value === '') {
                        // Permitir valores nulos según la configuración de allowNull
                        return;
                    }

                    if (value) {
                        value = value.trim();
                        if (value.length < 1) { throw new ControlException('La descripción debe estar informada', 500); }
                        if (value.length > 200) { throw new ControlException('La descripción no debe superar los 200 caracteres', 500); }

                        const regexp = new RegExp('^([0-9A-Za-z ñÑÁÉÍÓÚÄËÏÖÜáéíóúäëïöüÇç&\'._@-]+)$');
                        if (!value.match(regexp)) {
                            throw new ControlException('El formato de la descripción es incorrecto', 500);
                        }
                        
                    }
                }
            }
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            defaultValue: null,
            validate: {
                validateCustom: (value: any) => {
                    if (!value) { throw new ControlException('El nombre debe estar informado', 500); }

                    value = value.trim();
                    if (value.length < 1) { throw new ControlException('El nombre debe estar informado', 500); }
                    if (value.length > 100) { throw new ControlException('El nombre no debe superar los 100 caracteres', 500); }

                    const regexp = new RegExp('^([0-9A-Za-z ñÑÁÉÍÓÚÄËÏÖÜáéíóúäëïöüÇç&\'._@-]+)$');
                    if (!value.match(regexp)) {
                        throw new ControlException('El formato del nombre del documento es incorrecto', 500);
                    }
                    
                }
            }
        },
        typedoc: {
            type: DataTypes.ENUM('SD', 'DOC', 'PDF'),
            allowNull: false,
            defaultValue: 'SD',
            validate: {
                isIn: {
                    args: [['SD', 'DOC', 'PDF']],
                    msg: 'El tipo debe ser uno de los siguientes valores: SD, DOC, PDF'
                }
            }
        },
        course: {
            type: DataTypes.ENUM('SD', '1ESO', '2ESO', '3ESO', '4ESO', '1BACH'),
            allowNull: false,
            defaultValue: 'SD',
            validate: {
                isIn: {
                    args: [['SD', '1ESO', '2ESO', '3ESO', '4ESO', '1BACH']],
                    msg: 'El tipo debe ser uno de los siguientes valores: SD,1ESO,2ESO,3ESO,4ESO,1BACH'
                }
            }
        },
        period: {
            type: DataTypes.ENUM('SD', '1TRI', '2TRI', '3TRI', 'SEP'),
            allowNull: false,
            defaultValue: 'SD',
            validate: {
                isIn: {
                    args: [['SD', '1TRI', '2TRI', '3TRI', 'SEP']],
                    msg: 'El tipo debe ser uno de los siguientes valores: SD,1TRI,2TRI,3TRI,SEP'
                }
            }
        },
        classdoc: {
            type: DataTypes.ENUM('SD', 'APUNTES', 'EXENTOS', 'PTI', 'CCP'),
            allowNull: false,
            defaultValue: 'SD',
            validate: {
                isIn: {
                    args: [['SD', 'APUNTES', 'EXENTOS', 'PTI', 'CCP']],
                    msg: 'El tipo debe ser uno de los siguientes valores: SD,APUNTES,EXENTOS,PTI,CCP'
                }
            }
        },
        timestamp: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        active: {
            type: DataTypes.INTEGER(1),
            allowNull: false,
            defaultValue: '1'
        }
    }, {
        tableName: 'documents',
        timestamps: false
    });

    return Documents;
};